'use client';

import { t as tr, locale, getLanguage } from "./i18n.mjs";
import { trackToolUse } from './analytics.mjs';
import { detectImageType, imageMime, isAnimatedAVIF } from './image-type.mjs';
import {runAVIF} from './avif-client.mjs';
import { useRef, useState, useEffect } from 'react';
import { ArrowDown, ArrowUpRight, Check, FileImage, ImagePlus, Layers, LockKeyhole, Minus, X } from 'lucide-react';
type Item = {
  id: number;
  file: File;
  preview: string;
  url?: string;
  size?: number;
  name?: string;
  error?: string;
  status: string;
};
const size = (n: number) => n < 1048576 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1048576).toFixed(1)} MB`;
type HeicDecoder = (options: {
  blob: Blob;
  type: string;
}) => Promise<Blob>;
let decoderPromise: Promise<HeicDecoder> | undefined;
function loadHeic(): Promise<HeicDecoder> {
  const win = window as unknown as {
    HeicTo?: HeicDecoder;
  };
  if (win.HeicTo) return Promise.resolve(win.HeicTo);
  if (!decoderPromise) decoderPromise = new Promise<HeicDecoder>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/heic-to@1.6.7/dist/iife/heic-to.js';
    const timer = setTimeout(() => {
      script.remove();
      reject(new Error('HEIC 변환기 로딩 시간이 초과되었습니다. 다시 시도해 주세요.'));
    }, 60000);
    script.onload = () => {
      clearTimeout(timer);
      if (win.HeicTo) resolve(win.HeicTo);else reject(new Error('HEIC 변환기를 초기화할 수 없습니다.'));
    };
    script.onerror = () => {
      clearTimeout(timer);
      script.remove();
      reject(new Error('HEIC 변환기를 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.'));
    };
    document.head.appendChild(script);
  }).catch(e => {
    decoderPromise = undefined;
    throw e;
  });
  return decoderPromise;
}
const fileType = (f: File) => ({'image/heic':'heic','image/heif':'heic','image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/avif':'avif'})[f.type] || '';
export default function Converter({
  kind
}: {
  kind: 'webp' | 'heic';
}) {
  const [items, setItems] = useState<Item[]>([]),
    [format, setFormat] = useState('jpg'),
    [from, setFrom] = useState('auto'),
    [quality, setQuality] = useState(92),
    [busy, setBusy] = useState(false),
    [drag, setDrag] = useState(false),
    [notice, setNotice] = useState('');
  const [imageUrl, setImageUrl] = useState(''),
    [loadingUrl, setLoadingUrl] = useState(false),
    [urlError, setUrlError] = useState('');
  const avifController=useRef<AbortController|null>(null);
  const input = useRef<HTMLInputElement>(null);
  const seq = useRef(0), mounted = useRef(true), generation = useRef(0);
  const add = async (files: FileList | File[]) => {
    const ticket = generation.current;
    const next: Item[] = [];
    let errors = 0;
    for (const original of Array.from(files)) {
      try {
        const type = await detectImageType(original);
        if (!mounted.current || ticket !== generation.current) break;
        if (!type || (from !== 'auto' && type !== from)) { errors++; continue; }
        const file = new File([original], original.name, {type: imageMime(type), lastModified: original.lastModified});
        next.push({id: ++seq.current, file, preview: URL.createObjectURL(file), status: '변환 대기'});
      } catch { errors++; }
    }
    if (!mounted.current || ticket !== generation.current) { next.forEach(i => URL.revokeObjectURL(i.preview)); return; }
    setItems(old => [...old, ...next]);
    setNotice(errors ? `지원하지 않거나 FROM 선택과 다른 파일 ${errors}개를 제외했습니다.` : '');
  };
  const urlController = useRef<AbortController | null>(null);
  const latest = useRef(items);
  latest.current = items;
  useEffect(() => { mounted.current = true; return () => {
    mounted.current = false;
    generation.current++;
    urlController.current?.abort();
    avifController.current?.abort();
    latest.current.forEach(i => {
      URL.revokeObjectURL(i.preview);
      if (i.url) URL.revokeObjectURL(i.url);
    });
  }; }, []);
  const loadUrl = async () => {
    setUrlError('');
    let parsed: URL;
    try {
      parsed = new URL(imageUrl.trim());
      if (!['https:', 'http:'].includes(parsed.protocol) || parsed.username || parsed.password) throw new Error();
    } catch {
      setUrlError('http 또는 https로 시작하는 이미지 주소를 입력해 주세요.');
      return;
    }
    setLoadingUrl(true);
    const controller = new AbortController();
    urlController.current = controller;
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(parsed.href, {
        mode: 'cors',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        signal: controller.signal
      });
      if (!response.ok) throw new Error(`이미지를 불러오지 못했습니다. (HTTP ${response.status})`);
      if (Number(response.headers.get('content-length')) > 30 * 1024 * 1024) throw new Error('30MB 이하의 이미지를 사용해 주세요.');
      const blob = await response.blob();
      if (blob.size > 30 * 1024 * 1024) throw new Error('30MB 이하의 이미지를 사용해 주세요.');
      const type=await detectImageType(blob);
      if(!type)throw new Error('지원하는 이미지 파일의 직접 주소를 입력해 주세요.');
      let name='linked-image.'+type;
      try{name=decodeURIComponent(parsed.pathname.split('/').pop()||name).replace(/[<>:"/\\|?*]/g,'_').slice(-100);}catch{}
      if(!/\.(webp|avif|heic|heif|jpe?g|png)$/i.test(name))name+='.'+type;
      if(!mounted.current)return;
      const file=new File([blob],name,{type:imageMime(type)});
      setFrom('auto');
      setItems(old => [...old, {
        id: ++seq.current,
        file,
        preview: URL.createObjectURL(file),
        status: '변환 대기'
      }]);
      setNotice('링크 이미지를 추가했습니다. 변환하기를 눌러주세요.');
      setImageUrl('');
    } catch (e) {
      if (!mounted.current) return;
      setUrlError(e instanceof TypeError ? '이 사이트가 외부 접근을 막았거나 네트워크 오류가 발생했습니다. 이미지 주소를 새 탭에서 열어 저장한 후 파일로 추가해 주세요.' : (e as Error).name === 'AbortError' ? '불러오기 시간이 초과됐습니다. 다시 시도해 주세요.' : (e as Error).message);
    } finally {
      clearTimeout(timer);
      if (mounted.current) setLoadingUrl(false);
      urlController.current = null;
    }
  };
  const remove = (id: number) => setItems(old => old.filter(i => {
    if (i.id !== id) return true;
    URL.revokeObjectURL(i.preview);
    if (i.url) URL.revokeObjectURL(i.url);
    return false;
  }));
  const clear = () => {
    generation.current++;
    items.forEach(i => {
      URL.revokeObjectURL(i.preview);
      if (i.url) URL.revokeObjectURL(i.url);
    });
    setItems([]);
  };
  const download = (i: Item, bulk = false) => {
    if (!i.url) return;
    const a = document.createElement('a');
    a.href = i.url;
    a.download = i.name!;
    a.click();
    if (!bulk) trackToolUse(kind, 'download', { output_format: format, file_count: 1 });
  };
  const convert = async () => {
    setBusy(true);
    setNotice('');
    let succeeded = 0;
    for (const item of items) {
      if (!mounted.current) break;
      setItems(old => old.map(i => i.id === item.id ? {
        ...i,
        status: '변환 중…',
        error: undefined
      } : i));
      let bitmap: ImageBitmap | undefined;
      let canvas: HTMLCanvasElement | undefined;
      try {
        if (from !== 'auto' && fileType(item.file) !== from) throw new Error('FROM 포맷과 다른 파일입니다. 자동 감지를 선택해 주세요.');
        const bytes = new Uint8Array(await item.file.arrayBuffer());
        if (!mounted.current) break;
        let animated = false;
        for (let p = 12; fileType(item.file) === 'webp' && p + 8 <= bytes.length;) {
          const type = String.fromCharCode(...bytes.slice(p, p + 4));
          if (type === 'ANIM') {
            animated = true;
            break;
          }
          const len = new DataView(bytes.buffer).getUint32(p + 4, true);
          p += 8 + len + len % 2;
        }
        if(fileType(item.file)==='avif'&&isAnimatedAVIF(bytes))throw new Error('움직이는 AVIF는 지원하지 않습니다. 정지 이미지를 사용해 주세요.');
        if (animated) throw new Error('움직이는 WebP는 지원하지 않습니다.');
        let source: Blob = item.file;
        if (fileType(item.file) === 'heic') {
          setItems(old => old.map(i => i.id === item.id ? {
            ...i,
            status: 'HEIC 변환 중…'
          } : i));
          const decoder = await loadHeic();
          if (!mounted.current) break;
          source = await decoder({
            blob: item.file,
            type: 'image/png'
          });
        }
        if (!mounted.current) break;
        avifController.current=new AbortController();
        try{bitmap=await createImageBitmap(source);}catch(error){
          if(fileType(item.file)!=='avif')throw error;
          const decoded:any=await runAVIF('decode',{buffer:await source.arrayBuffer()},avifController.current.signal);
          bitmap=await createImageBitmap(new ImageData(new Uint8ClampedArray(decoded.data),decoded.width,decoded.height));
        }
        if (!mounted.current) break;
        if (bitmap.width * bitmap.height > 40000000) throw new Error('40메가픽셀 이하 이미지를 사용해 주세요.');
        canvas = document.createElement('canvas');
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('이 브라우저에서 변환할 수 없습니다.');
        if (format === 'jpg') {
          ctx.fillStyle = '#fff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(bitmap, 0, 0);
        const blob = format==='avif'?new Blob([await runAVIF('encode',{pixels:ctx.getImageData(0,0,canvas.width,canvas.height),quality},avifController.current.signal) as ArrayBuffer],{type:'image/avif'}):await new Promise<Blob>((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject(new Error('변환에 실패했습니다.')), format === 'jpg' ? 'image/jpeg' : format === 'webp' ? 'image/webp' : 'image/png', quality / 100));
        if (blob.type !== (format === 'jpg' ? 'image/jpeg' : 'image/' + format)) throw new Error('이 브라우저에서 선택한 출력 포맷을 지원하지 않습니다.');
        if (!mounted.current) break;
        const url = URL.createObjectURL(blob);
        if (item.url) URL.revokeObjectURL(item.url);
        setItems(old => old.map(i => i.id === item.id ? {
          ...i,
          url,
          size: blob.size,
          name: item.file.name.replace(/\.(webp|avif|heic|heif|jpe?g|png)$/i, '') + '.' + format,
          status: '변환 완료'
        } : i));
        succeeded++;
        canvas.width = 0;
        canvas.height = 0;
      } catch (e) {
        if (!mounted.current) break;
        if (item.url) URL.revokeObjectURL(item.url);
        setItems(old => old.map(i => i.id === item.id ? {
          ...i,
          url: undefined,
          status: '변환 실패',
          error: e instanceof Error ? e.message : '파일을 읽을 수 없습니다.'
        } : i));
      } finally {
        bitmap?.close();
        if (canvas) { canvas.width = 0; canvas.height = 0; }
      }
    }
    if (succeeded > 0) trackToolUse(kind, 'convert', { output_format: format, file_count: succeeded });
    if (mounted.current) setBusy(false);
  };
  const invalidateResults = () => setItems(old => old.map(i => {
    if (i.url) URL.revokeObjectURL(i.url);
    return {...i,url:undefined,size:undefined,name:undefined,status:'변환 대기',error:undefined};
  }));
  const done = items.filter(i => i.url);
  return <div className="converter"><section className="workspace"><div className="main-panel"><div className={'dropzone ' + (drag ? 'drag' : '')} onDragOver={e => {
          e.preventDefault();
          if (!busy) setDrag(true);
        }} onDragLeave={() => setDrag(false)} onDrop={e => {
          e.preventDefault();
          setDrag(false);
          if (!busy) add(e.dataTransfer.files);
        }}><div className="file-art"><div className="back-file" /><div className="front-file"><FileImage size={37} strokeWidth={1.3} /><span>{tr(from === 'auto' ? 'IMAGE' : from.toUpperCase())}</span></div><div className="plus">+</div></div><h2>{tr(`여기에 ${from === 'auto' ? '이미지' : from.toUpperCase()} 파일을 놓아주세요`)}</h2><p>{tr("여러 파일을 한 번에 추가할 수 있어요")}</p><button disabled={busy} className="select" onClick={() => input.current?.click()}><ImagePlus size={18} />{tr(" 파일 선택하기")}</button><input ref={input} type="file" accept={from === 'auto' ? '.webp,.avif,.heic,.heif,.jpg,.jpeg,.png' : from === 'heic' ? '.heic,.heif' : from === 'jpg' ? '.jpg,.jpeg' : '.' + from} multiple hidden onChange={e => {
            if (e.target.files) add(e.target.files);
            e.target.value = '';
          }} /><small>{tr("AVIF · HEIC · WEBP · JPG · PNG / 원본 해상도 유지")}</small></div>{tr(['webp','heic'].includes(kind) && <div className="url-section"><form className="url-form" onSubmit={e => {
            e.preventDefault();
            loadUrl();
          }}><input type="url" aria-label={tr("이미지 주소")} placeholder={tr("https://.../image.avif 링크 붙여넣기")} value={imageUrl} disabled={busy || loadingUrl} onChange={e => setImageUrl(e.target.value)} /><button type="submit" disabled={busy || loadingUrl || !imageUrl.trim()}>{tr(loadingUrl ? '불러오는 중…' : '링크 불러오기')}</button></form><p className="url-help">{tr("공개 이미지의 직접 주소를 입력하세요. 나무위키 등 외부 접근을 차단한 사이트는 파일을 저장해 추가해 주세요.")}</p>{tr(urlError && <p className="error" role="alert">{tr(urlError)}</p>)}</div>)}<div className="queue-title"><span>{tr("내 파일 ")}<b>{tr(items.length.toString().padStart(2, '0'))}</b></span>{tr(items.length > 0 && <button className="text-button" disabled={busy} onClick={clear}>{tr("모두 지우기")}</button>)}</div><div className="file-list" aria-live="polite">{tr(items.length === 0 ? <div className="empty"><Layers size={24} /><p>{tr("추가한 이미지가 여기에 표시됩니다.")}</p></div> : items.map(i => <div className="file-row" key={i.id}>{tr(fileType(i.file) === 'heic' && !i.url ? <div className="heic-thumb">HEIC</div> : <img src={fileType(i.file) === 'heic' ? i.url : i.preview} alt={tr("")} />)}<div className="file-info"><strong>{i.file.name}</strong><span>{tr(size(i.file.size))} {tr(i.size && <>→ {tr(size(i.size))}</>)}<em className={i.url ? 'complete' : ''}>{tr(i.status)}</em></span>{tr(i.error && <small className="error">{tr(i.error)}</small>)}</div>{tr(i.url && <button className="icon-button" title={tr(`${i.name} 다운로드`)} aria-label={tr(`${i.name} 다운로드`)} onClick={() => download(i)}><ArrowDown size={18} /></button>)}<button className="icon-button" disabled={busy} aria-label={tr(`${i.file.name} 삭제`)} onClick={() => remove(i.id)}><X size={16} /></button></div>))}</div>{tr(notice && <p role="status" className="notice">{tr(notice)}</p>)}</div><aside><div className="settings-title"><span>{tr("변환 설정")}</span><span>01 — 02</span></div><div className="format-direction"><label>FROM <span>{tr("원본 포맷")}</span><select aria-label={tr("FROM 원본 포맷")} value={from} disabled={busy} onChange={e => setFrom(e.target.value)}><option value="auto">{tr("자동 감지")}</option><option value="heic">HEIC / HEIF</option><option value="webp">WebP</option><option value="avif">AVIF</option><option value="jpg">JPG</option><option value="png">PNG</option></select></label><span className="direction-arrow">→</span><label>TO <span>{tr("저장 포맷")}</span><select aria-label={tr("TO 저장 포맷")} value={format} disabled={busy} onChange={e => {
              setFormat(e.target.value);
              setItems(old => old.map(i => {
                if (i.url) URL.revokeObjectURL(i.url);
                return {
                  ...i,
                  url: undefined,
                  size: undefined,
                  status: '변환 대기',
                  error: undefined
                };
              }));
            }}><option value="jpg">JPG</option><option value="png">PNG</option><option value="webp">WebP</option><option value="avif">AVIF</option></select></label></div><p className="format-hint">{tr("여러 포맷이 섞여 있다면 자동 감지를 선택하세요.")}</p><label className="label second">02 <b>{tr(format !== 'png' ? '이미지 품질' : '배경 처리')}</b>{tr(format !== 'png' && <strong>{tr(quality)}%</strong>)}</label>{tr(format !== 'png' ? <><input aria-label={tr("이미지 품질")} disabled={busy} className="slider" type="range" min="10" max="100" value={quality} onChange={e => { setQuality(+e.target.value); invalidateResults(); }} /><div className="range-label"><span>{tr("작은 용량")}</span><span>{tr("높은 품질")}</span></div><p className="setting-note">{tr(format === 'jpg' ? '투명한 영역은 흰색으로 저장됩니다.' : '투명 배경을 유지하며 용량을 줄여요.')}</p></> : <div className="png-note"><Check size={17} />{tr(" 투명 배경을 그대로 유지해요")}<p>{tr("PNG는 품질 손실 없이 저장됩니다.")}</p></div>)}<div className="actions"><button disabled={!items.length || busy || loadingUrl} className="convert" onClick={convert}>{tr(busy ? '이미지를 변환하고 있어요…' : `${items.length ? items.length + '개 이미지 ' : ''}변환하기`)}<ArrowUpRight size={20} /></button><button className="download" disabled={!done.length || busy} onClick={async () => {
            trackToolUse(kind, 'download', { output_format: format, file_count: done.length });
            for (const i of done) {
              download(i, true);
              await new Promise(r => setTimeout(r, 350));
            }
            setNotice('여러 파일 저장이 차단되면 브라우저에서 자동 다운로드를 허용하거나 개별 다운로드 버튼을 사용해 주세요.');
          }}><ArrowDown size={17} />{tr(" 모두 다운로드 ")}{tr(done.length > 0 && `(${done.length})`)}</button></div><p className="heic-note">{tr("AVIF 변환기는 필요할 때 기기에 다운로드됩니다. 정지 이미지만 지원하며 메타데이터와 HDR은 유지되지 않습니다.")}</p><p className="heic-note">{tr("HEIC 첫 변환 시 변환기를 다운로드합니다. 사진은 전송하지 않으며, 인터넷 연결이 필요합니다. 사진 메타데이터와 Live Photo의 동영상은 유지되지 않습니다.")}</p><div className="privacy"><LockKeyhole size={18} /><p>{tr("당신의 이미지는 당신에게만.")}<br /><span>{tr("모든 변환은 기기 안에서 처리되며")}<br />{tr("서버에 이미지를 저장하지 않습니다.")}</span></p></div></aside></section></div>;
}
