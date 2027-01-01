import { useId, useState } from 'react';
import { useT } from '../../i18n/I18nContext';

/*
 * Trading calculators for a US dollar account. Everything runs in the browser; nothing is sent anywhere.
 * Contract sizes follow the common convention (100,000 units per FX lot, 100 ounces per gold lot).
 * Brokers can differ, so the page tells visitors to check their broker's contract specifications.
 */
const INSTRUMENTS = [
  { id: 'EURUSD', label: 'EUR/USD', contract: 100000, pip: 0.0001, base: 'EUR', quote: 'USD', price: 1.08 },
  { id: 'GBPUSD', label: 'GBP/USD', contract: 100000, pip: 0.0001, base: 'GBP', quote: 'USD', price: 1.27 },
  { id: 'AUDUSD', label: 'AUD/USD', contract: 100000, pip: 0.0001, base: 'AUD', quote: 'USD', price: 0.66 },
  { id: 'USDJPY', label: 'USD/JPY', contract: 100000, pip: 0.01, base: 'USD', quote: 'JPY', price: 150 },
  { id: 'USDCHF', label: 'USD/CHF', contract: 100000, pip: 0.0001, base: 'USD', quote: 'CHF', price: 0.88 },
  { id: 'XAUUSD', label: 'XAU/USD (gold)', contract: 100, pip: 0.1, base: 'XAU', quote: 'USD', price: 2000 },
];

const num = (v) => {
  const n = Number(String(v).replace(/,/g, ''));
  return Number.isFinite(n) ? n : NaN;
};
const usd = (n) => (Number.isFinite(n) ? `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '–');
const plain = (n, d = 2) => (Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: d }) : '–');

/** Value in US dollars of a one-pip move on one lot, at the given price. */
const pipValuePerLot = (ins, price) => (ins.quote === 'USD' ? ins.contract * ins.pip : (ins.contract * ins.pip) / price);
/** Size of the position in US dollars. */
const notional = (ins, lots, price) => (ins.base === 'USD' ? lots * ins.contract : lots * ins.contract * price);

function Field({ label, value, onChange, hint, step = 'any', suffix }) {
  const id = useId();
  const t = useT();
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted">{t(label)}</span>
      <span className="relative block">
        <input id={id} type="number" inputMode="decimal" step={step} min="0" value={value} onChange={(e) => onChange(e.target.value)} className="field tabular-nums" dir="ltr" />
        {suffix && <span className="pointer-events-none absolute inset-y-0 end-3 grid place-items-center text-xs text-faint">{t(suffix)}</span>}
      </span>
      {hint && <span className="mt-1 block text-xs text-faint">{t(hint)}</span>}
    </label>
  );
}

function InstrumentSelect({ value, onChange }) {
  const id = useId();
  const t = useT();
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted">{t('Instrument')}</span>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="field" dir="ltr">
        {INSTRUMENTS.map((i) => <option key={i.id} value={i.id}>{i.label}</option>)}
      </select>
    </label>
  );
}

function Result({ label, value, strong }) {
  const t = useT();
  return (
    <div className="flex items-baseline justify-between gap-3 border-t border-line py-2.5 first:border-t-0">
      <dt className="text-sm text-muted">{t(label)}</dt>
      <dd dir="ltr" className={`tabular-nums ${strong ? 'text-xl font-semibold text-ink' : 'text-sm font-medium'}`}>{value}</dd>
    </div>
  );
}

function Card({ title, intro, children, results }) {
  const t = useT();
  return (
    <section className="glass flex flex-col p-6">
      <h2 className="text-xl font-semibold">{t(title)}</h2>
      <p className="mt-1 text-sm leading-relaxed text-muted">{t(intro)}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">{children}</div>
      <dl className="mt-5 rounded-2xl border border-line bg-[var(--glass)] px-4 py-1.5">{results}</dl>
    </section>
  );
}

const useInstrument = (initial) => {
  const [id, setId] = useState(initial);
  const ins = INSTRUMENTS.find((i) => i.id === id);
  const [price, setPrice] = useState(String(ins.price));
  const change = (next) => {
    setId(next);
    setPrice(String(INSTRUMENTS.find((i) => i.id === next).price));
  };
  return { ins, id, change, price, setPrice };
};

function PositionSize() {
  const t = useT();
  const { ins, id, change, price, setPrice } = useInstrument('EURUSD');
  const [balance, setBalance] = useState('1000');
  const [riskPct, setRiskPct] = useState('1');
  const [stop, setStop] = useState('20');
  const risk = (num(balance) * num(riskPct)) / 100;
  const perLot = pipValuePerLot(ins, num(price));
  const lots = risk / (num(stop) * perLot);
  return (
    <Card
      title="Position size"
      intro="How big a trade can be so that hitting your stop loss costs only the amount you chose."
      results={
        <>
          <Result label="Amount at risk" value={usd(risk)} />
          <Result label="Pip value for 1 lot" value={usd(perLot)} />
          <Result label="Position size" value={t('{n} lots', { n: plain(lots, 2) })} strong />
        </>
      }
    >
      <InstrumentSelect value={id} onChange={change} />
      <Field label="Current price" value={price} onChange={setPrice} />
      <Field label="Account balance (USD)" value={balance} onChange={setBalance} />
      <Field label="Risk per trade" value={riskPct} onChange={setRiskPct} suffix="%" />
      <Field label="Stop loss distance" value={stop} onChange={setStop} suffix="pips" hint={ins.id === 'XAUUSD' ? 'For gold here, 1 pip is a $0.10 move in the price.' : undefined} />
    </Card>
  );
}

function PipValue() {
  const { ins, id, change, price, setPrice } = useInstrument('USDJPY');
  const [lots, setLots] = useState('1');
  const perLot = pipValuePerLot(ins, num(price));
  return (
    <Card
      title="Pip value"
      intro="What a one-pip move is worth in US dollars for your trade size."
      results={
        <>
          <Result label="Pip size" value={String(ins.pip)} />
          <Result label="Pip value for 1 lot" value={usd(perLot)} />
          <Result label="Pip value for your trade" value={usd(perLot * num(lots))} strong />
        </>
      }
    >
      <InstrumentSelect value={id} onChange={change} />
      <Field label="Current price" value={price} onChange={setPrice} />
      <Field label="Trade size" value={lots} onChange={setLots} suffix="lots" />
    </Card>
  );
}

function Margin() {
  const { ins, id, change, price, setPrice } = useInstrument('XAUUSD');
  const [lots, setLots] = useState('0.1');
  const [leverage, setLeverage] = useState('100');
  const size = notional(ins, num(lots), num(price));
  return (
    <Card
      title="Margin"
      intro="How much of your account a trade ties up as margin at a given leverage."
      results={
        <>
          <Result label="Position value" value={usd(size)} />
          <Result label="Margin required" value={usd(size / num(leverage))} strong />
        </>
      }
    >
      <InstrumentSelect value={id} onChange={change} />
      <Field label="Current price" value={price} onChange={setPrice} />
      <Field label="Trade size" value={lots} onChange={setLots} suffix="lots" />
      <Field label="Leverage" value={leverage} onChange={setLeverage} hint="Enter 100 for 1:100." />
    </Card>
  );
}

function ProfitLoss() {
  const t = useT();
  const { ins, id, change } = useInstrument('EURUSD');
  const [side, setSide] = useState('buy');
  const [entry, setEntry] = useState('1.0800');
  const [exit, setExit] = useState('1.0850');
  const [lots, setLots] = useState('0.1');
  const onInstrument = (next) => {
    change(next);
    const p = INSTRUMENTS.find((i) => i.id === next).price;
    setEntry(String(p));
    setExit(String(+(p * 1.005).toFixed(next === 'USDJPY' ? 2 : next === 'XAUUSD' ? 1 : 4)));
  };
  const move = (num(exit) - num(entry)) * (side === 'buy' ? 1 : -1);
  const inQuote = move * ins.contract * num(lots);
  const result = ins.quote === 'USD' ? inQuote : inQuote / num(exit);
  return (
    <Card
      title="Profit and loss"
      intro="The result of a trade between two prices, before spreads, commission and swaps."
      results={
        <>
          <Result label="Move" value={t('{n} pips', { n: plain(move / ins.pip, 1) })} />
          <Result label="Profit or loss" value={usd(result)} strong />
        </>
      }
    >
      <InstrumentSelect value={id} onChange={onInstrument} />
      <fieldset>
        <legend className="mb-1.5 block text-xs font-medium text-muted">{t('Direction')}</legend>
        <div className="grid grid-cols-2 gap-1 rounded-xl border border-line p-1">
          {['buy', 'sell'].map((s) => (
            <button key={s} type="button" aria-pressed={side === s} onClick={() => setSide(s)} className={`min-h-10 rounded-lg text-sm font-semibold ${side === s ? 'bg-brand text-on-accent' : 'text-muted hover:text-ink'}`}>
              {t(s === 'buy' ? 'Buy' : 'Sell')}
            </button>
          ))}
        </div>
      </fieldset>
      <Field label="Entry price" value={entry} onChange={setEntry} />
      <Field label="Exit price" value={exit} onChange={setExit} />
      <Field label="Trade size" value={lots} onChange={setLots} suffix="lots" />
    </Card>
  );
}

export default function Calculators() {
  const t = useT();
  return (
    <>
      <div className="grid gap-4 xl:grid-cols-2">
        <PositionSize />
        <PipValue />
        <Margin />
        <ProfitLoss />
      </div>
      <p className="mt-4 text-xs leading-relaxed text-faint">
        {t('For a US dollar account, using 100,000 units per currency lot and 100 ounces per gold lot. Brokers can use different contract sizes, so check the contract specifications with your broker. Results are estimates for learning only.')}
      </p>
    </>
  );
}
