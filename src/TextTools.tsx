import { t as tr, locale, getLanguage } from "./i18n.mjs";
import { trackToolUse } from './analytics.mjs';
import { useState } from 'react';
import { Copy, Search, Trash2 } from 'lucide-react';
import { fontStyles, stylize, symbolGroups } from './text-tools.mjs';
function useCopy(toolId: string) {
  const [status, setStatus] = useState('');
  const copy = async (text: string, meta?: Record<string, string>) => {
    try {
      await navigator.clipboard.writeText(text);
      trackToolUse(toolId, 'copy', meta);
      setStatus(`복사했어요: ${text.slice(0, 40)}`);
    } catch {
      setStatus('복사를 사용할 수 없어요. 텍스트를 선택해 직접 복사해 주세요.');
    }
  };
  return {
    status,
    copy
  };
}
export function Symbols() {
  const [category, setCategory] = useState('전체'),
    [search, setSearch] = useState(''),
    [collection, setCollection] = useState('');
  const {
    status,
    copy
  } = useCopy('symbols');
  const groups = symbolGroups.filter(g => (category === '전체' || category === g.name) && (!search || `${tr(g.name)} ${tr(g.hint)} ${g.name} ${g.chars.join('')}`.toLowerCase().includes(search.trim().toLowerCase())));
  return <div className="symbols-page">
 <div className="tool-heading"><span className="eyebrow">SPECIAL CHARACTERS</span><h1>{tr("특수문자")}</h1><p>{tr("윈도우에서도 맥에서도. 특수문자를 클릭해 모은 뒤 복사 버튼을 누르세요.")}</p></div>
 <div className="shortcut-guide"><span><b>Windows</b> Win + . <small>{tr("이모지·기호 패널")}</small></span><span><b>Mac</b> Control + Command + Space <small>{tr("문자 뷰어")}</small></span></div>
 <div className="text-tool-controls"><label className="tool-search"><Search size={16} /><input aria-label={tr("특수문자 검색")} placeholder={tr("하트, 화살표, 단위…")} value={search} onChange={e => setSearch(e.target.value)} /></label><div className="symbol-tabs">{tr(['전체', ...symbolGroups.map(g => g.name)].map(c => <button key={c} className={category === c ? 'active' : ''} onClick={() => setCategory(c)}>{tr(c)}</button>))}</div></div>
 <section className="symbol-compose symbol-compose-floating" aria-label={tr("특수문자 모아 쓰기")}><label htmlFor="symbol-collection">{tr("모아 쓰기 ")}<small>{tr("선택한 문자가 여기에 쌓여요.")}</small></label><div><input id="symbol-collection" value={collection} onChange={e => setCollection(e.target.value)} placeholder={tr("문자를 골라 나만의 조합을 만드세요.")} /><button onClick={() => void copy(collection)} disabled={!collection}><Copy size={15} />{tr("전체 복사")}</button><button aria-label={tr("모은 문자 지우기")} onClick={() => setCollection('')} disabled={!collection}><Trash2 size={15} /></button></div><p className="copy-feedback" role="status">{tr(status || '문자를 클릭해 모은 뒤 전체 복사를 눌러 주세요.')}</p></section>
 <div className="symbol-sections">{tr(groups.map(g => <section key={g.name} className="symbol-group"><h2>{tr(g.name)}<small>{tr(g.chars.length)}</small></h2><div className="symbol-grid">{tr(g.chars.map((c, i) => <button key={i} title={tr(`${c} · ${Array.from(c).map(x => 'U+' + x.codePointAt(0)!.toString(16).toUpperCase()).join(' ')}`)} aria-label={tr(`${c} 입력`)} onClick={() => setCollection(v => v + c)}>{tr(c)}</button>))}</div></section>))}</div>{tr(!groups.length && <p className="no-results">{tr("검색한 문자가 없어요. 다른 분류나 검색어를 사용해 주세요.")}</p>)}
 <p className="text-tool-note">{tr("Windows 한글 입력기에서는 자음 입력 후 한자 키로도 특수문자를 선택할 수 있어요. 단축키와 문자 모양은 OS·입력기·글꼴에 따라 달라질 수 있습니다.")}</p>
 </div>;
}
export function InstaFonts() {
  const [input, setInput] = useState('MY POCKET UTILITY'),
    {
      status,
      copy
    } = useCopy('insta-fonts');
  return <>
 <div className="tool-heading"><span className="eyebrow">INSTA FONTS</span><h1>{tr("인스타 폰트")}</h1><p>{tr("영문과 숫자를 입력하고 마음에 드는 스타일을 복사하세요.")}</p></div>
 <section className="font-input"><label htmlFor="font-text">{tr("변환할 문장")}</label><textarea id="font-text" value={input} maxLength={2000} onChange={e => setInput(e.target.value)} placeholder={tr("Write your message here")} /><div><span>{tr("한글·이모지·지원하지 않는 숫자는 원문 그대로 유지합니다.")}</span><span>{tr(input.length)} / 2,000</span></div></section>
 <p className="copy-feedback" role="status">{tr(status || '입력하면 12가지 스타일로 바로 변환됩니다.')}</p><div className="font-results">{tr(fontStyles.map(style => {
        const output = stylize(input, style.id);
        return <section className="font-result" key={style.id}><div><h2>{tr(style.name)}</h2><button disabled={!input} onClick={() => void copy(output, { style: style.id })}><Copy size={15} />{tr("복사")}</button></div><p>{tr(output || '문장을 입력해 주세요.')}</p></section>;
      }))}</div>
 <p className="text-tool-note">{tr("글꼴 파일이 아닌 유니코드 문자로 변환합니다. 인스타그램 등 붙여넣는 앱과 기기에 따라 모양이 다르거나 일부 글자가 표시되지 않을 수 있으며, 검색·스크린리더에서 일반 영문과 다르게 처리될 수 있어요.")}</p>
 </>;
}
