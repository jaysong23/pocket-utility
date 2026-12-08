import { t as tr, locale, getLanguage } from "./i18n.mjs";
import { routeHref } from './routing.mjs';
import { trackToolUse } from './analytics.mjs';
import { useEffect, useState } from 'react';
import { ArrowLeftRight, Copy, RefreshCw } from 'lucide-react';
import { units, convertUnit, parseAmount, formatValue, exchange } from './measure.mjs';
function Result({
  value,
  unit,
  error,
  onCopy
}: {
  value: number | null;
  unit: string;
  error: string;
  onCopy?: () => void;
}) {
  const [status, setStatus] = useState('');
  useEffect(() => setStatus(''), [value, unit]);
  return <div className="calc-result" aria-live="polite">{tr(error ? <p role="alert">{tr(error)}</p> : <><span>{tr("변환 결과")}</span><strong>{tr(value === null ? '—' : formatValue(value))} <small>{tr(unit)}</small></strong><button disabled={value === null || !Number.isFinite(value)} onClick={async () => {
        try {
          await navigator.clipboard.writeText(`${value} ${unit}`);
          onCopy?.();
          setStatus('복사했어요.');
        } catch {
          setStatus('결과를 직접 선택해 복사해 주세요.');
        }
      }}><Copy size={15} />{tr(" 결과 복사")}</button><small role="status">{tr(status)}</small></>)}</div>;
}
export function UnitConverter() {
  const [category, setCategory] = useState('길이'),
    [from, setFrom] = useState('m'),
    [to, setTo] = useState('cm'),
    [amount, setAmount] = useState('1');
  const list = units[category];
  let value = null,
    error = '';
  try {
    const n = parseAmount(amount);
    if (n !== null) value = convertUnit(n, category, from, to);
  } catch (e) {
    error = (e as Error).message;
  }
  return <><div className="tool-heading"><span className="eyebrow">UNIT CONVERTER</span><h1>{tr("단위 변환")}</h1><p>{tr("길이부터 압력, 온도, 데이터 용량까지 한곳에서 계산하세요.")}</p></div><div className="symbol-tabs calc-tabs">{tr(Object.keys(units).map(c => <button key={c} className={category === c ? 'active' : ''} onClick={() => {
        setCategory(c);
        setFrom(units[c][0][0]);
        setTo(units[c][1][0]);
        trackToolUse('units', 'select_category', { category: c });
      }}>{tr(c)}</button>))}</div><section className="calc-workspace"><label className="calc-amount">{tr("변환할 값")}<input inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} placeholder={tr("숫자 입력")} /></label><div className="calc-pair"><label>FROM<select value={from} onChange={e => setFrom(e.target.value)}>{tr(list.map(u => <option key={u[0]} value={u[0]}>{tr(u[1])} ({tr(u[0])})</option>))}</select></label><button className="calc-swap" aria-label={tr("단위 서로 바꾸기")} onClick={() => {
          setFrom(to);
          setTo(from);
          trackToolUse('units', 'swap', { category, from_unit: to, to_unit: from });
        }}><ArrowLeftRight size={20} /></button><label>TO<select value={to} onChange={e => setTo(e.target.value)}>{tr(list.map(u => <option key={u[0]} value={u[0]}>{tr(u[1])} ({tr(u[0])})</option>))}</select></label></div><Result value={value} unit={to} error={error} onCopy={() => trackToolUse('units', 'copy', { category, from_unit: from, to_unit: to })} /></section><p className="text-tool-note">{category === '길이' ? <>{tr('픽셀(px)과 mm 변환은 ')}<a href={routeHref('pixel-converter')}>{tr('픽셀·mm 변환')}</a>{tr('에서 계산할 수 있어요.')}{' '}</> : null}{tr(category === '데이터' ? 'KB·MB·GB는 1000 기준, KiB·MiB·GiB는 1024 기준입니다.' : category === '부피' ? '미국 갤런과 영국 갤런, 액량 온스는 서로 다른 단위입니다.' : category === '무게' ? '온스(oz)는 무게 단위이며 액량 온스(fl oz)와 다릅니다.' : '입력한 값은 기기 안에서 계산됩니다. 결과는 최대 12자리 유효숫자로 표시합니다.')}</p></>;
}
const currencies = [['KRW', '대한민국 원'], ['USD', '미국 달러'], ['JPY', '일본 엔'], ['EUR', '유로'], ['CNY', '중국 위안'], ['GBP', '영국 파운드'], ['HKD', '홍콩 달러'], ['TWD', '대만 달러'], ['AUD', '호주 달러'], ['CAD', '캐나다 달러'], ['CHF', '스위스 프랑'], ['SGD', '싱가포르 달러'], ['THB', '태국 바트'], ['NZD', '뉴질랜드 달러'], ['IDR', '인도네시아 루피아'], ['INR', '인도 루피']].filter(c => c[0] !== 'TWD');
export function CurrencyConverter() {
  const [from, setFrom] = useState('USD'),
    [to, setTo] = useState('KRW'),
    [amount, setAmount] = useState('1'),
    [data, setData] = useState<any>(null),
    [error, setError] = useState(''),
    [loading, setLoading] = useState(true),
    [reload, setReload] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setLoading(true);
    setData(null);
    setError('');
    const timer = setTimeout(() => controller.abort(), 15000);
    fetch('https://api.frankfurter.dev/v1/latest?base=USD', {
      signal: controller.signal,
      credentials: 'omit'
    }).then(r => {
      if (!r.ok) throw Error();
      return r.json();
    }).then(d => {
      if (d.base !== 'USD' || !/^\d{4}-\d{2}-\d{2}$/.test(d.date) || !d.rates || currencies.some(([c]) => c !== 'USD' && (!Number.isFinite(d.rates[c]) || d.rates[c] <= 0))) throw Error();
      if (active) setData({
        date: d.date,
        rates: {
          ...d.rates,
          USD: 1
        }
      });
    }).catch(() => {
      if (active) setError('환율을 불러오지 못했습니다. 인터넷 연결을 확인한 뒤 다시 시도해 주세요.');
    }).finally(() => {
      clearTimeout(timer);
      if (active) setLoading(false);
    });
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [reload]);
  let value = null,
    inputError = '';
  try {
    const n = parseAmount(amount);
    if (n !== null && n < 0) throw Error('금액은 0 이상으로 입력해 주세요.');
    if (n !== null && data) value = exchange(n, from, to, data.rates);
  } catch (e) {
    inputError = (e as Error).message;
  }
  return <><div className="tool-heading"><span className="eyebrow">CURRENCY CONVERTER</span><h1>{tr("환율 변환")}</h1><p>{tr("주요 15개 통화의 참고 환율로 간편하게 계산하세요.")}</p></div><section className="calc-workspace"><label className="calc-amount">{tr("변환할 금액")}<input inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} placeholder={tr("금액 입력")} /></label><div className="calc-pair"><label>FROM<select value={from} onChange={e => setFrom(e.target.value)}>{tr(currencies.map(([code, name]) => <option key={code} value={code}>{tr(code)} · {tr(name)}</option>))}</select></label><button className="calc-swap" aria-label={tr("통화 서로 바꾸기")} onClick={() => {
          setFrom(to);
          setTo(from);
        }}><ArrowLeftRight size={20} /></button><label>TO<select value={to} onChange={e => setTo(e.target.value)}>{tr(currencies.map(([code, name]) => <option key={code} value={code}>{tr(code)} · {tr(name)}</option>))}</select></label></div><Result value={value} unit={to} error={inputError || error} onCopy={() => trackToolUse('currency', 'copy', { from_unit: from, to_unit: to })} /><div className="rate-meta"><span role="status">{tr(loading ? '환율을 불러오는 중…' : data ? `기준일 ${data.date} · 1 ${from} = ${formatValue(exchange(1, from, to, data.rates))} ${to}` : '환율 정보 없음')}</span><button disabled={loading} onClick={() => setReload(n => n + 1)}><RefreshCw size={14} />{tr("새로고침")}</button></div></section><p className="text-tool-note">{tr("출처: ")}<a href="https://frankfurter.dev/" target="_blank" rel="noreferrer">{tr("Frankfurter · ECB 참고 환율 ↗")}</a>{tr(". 실시간 거래 환율이 아니며, 휴일에는 최근 발표일 환율을 사용합니다. 은행·카드사의 수수료와 환율 우대는 포함하지 않습니다. 환율 조회 시 금액은 전송하지 않습니다.")}</p></>;
}
