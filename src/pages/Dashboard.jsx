import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Flag, GraduationCap, Lightbulb, Megaphone, Route } from 'lucide-react';
import Button from '../components/ui/Button';
import { Reveal } from '../components/ui/Primitives';
import { SwapImage } from '../components/landing/OrbitGallery';
import { flatten } from '../components/journey/Roadmap';
import { useHow2SellProgress } from './HowToSell';
import { usePageMeta } from '../hooks/usePageMeta';
import { useClient } from '../context/ClientContext';
import { useSiteData } from '../context/SiteDataContext';
import { useI18n } from '../i18n/I18nContext';
import { modules } from '../data/how2sell';
import { tabs } from '../data/tabs';

// Usual trading-session hours in UTC. Real hours move with daylight saving, so the widget says they are approximate.
const sessions = [
  { city: 'Sydney', open: 22, close: 7 },
  { city: 'Tokyo', open: 0, close: 9 },
  { city: 'London', open: 8, close: 17 },
  { city: 'New York', open: 13, close: 22 },
];

const tips = [
  'Check a broker’s licence on the regulator’s own register, not only on the broker’s website.',
  'Leverage makes losses bigger as fast as it makes gains bigger.',
  'Read the retail loss percentage in a broker’s risk warning before you open an account.',
  'Trading costs include the spread, any commission and overnight financing.',
  'Practise on a demo account before you use real money.',
  'Tell people up front when a broker pays you for an introduction.',
  'Never share your trading password with anyone, including your introducer.',
];

const isOpen = (h, { open, close }) => (open < close ? h >= open && h < close : h >= open || h < close);
const localHour = (utcHour) => {
  const d = new Date();
  d.setUTCHours(utcHour, 0, 0, 0);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

function MarketSessions() {
  const { t } = useI18n();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);
  const h = now.getUTCHours() + now.getUTCMinutes() / 60;
  return (
    <div className="glass h-full p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-semibold">
          <Clock className="size-4" aria-hidden="true" />
          {t('Market sessions')}
        </h2>
        <span className="rounded-full bg-blue/8 px-2.5 py-1 text-xs font-medium">
          {t('Your time')} · {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
      <ul className="mt-4 grid gap-4">
        {sessions.map((s) => {
          const open = isOpen(h, s);
          const start = (s.open / 24) * 100;
          const length = (((s.close - s.open + 24) % 24) / 24) * 100;
          return (
            <li key={s.city}>
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="flex items-center gap-2 font-semibold">
                  <span className={`size-2 rounded-full ${open ? 'bg-[var(--burgundy)]' : 'bg-[var(--line)]'}`} aria-hidden="true" />
                  {t(s.city)}
                  <span className="font-normal text-muted" dir="ltr">{localHour(s.open)} – {localHour(s.close)}</span>
                </span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${open ? 'bg-[var(--burgundy)] text-[var(--ivory)]' : 'border border-line text-muted'}`}>
                  {open ? t('Open') : t('Closed')}
                </span>
              </div>
              <div className="relative mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--bg-2)]" aria-hidden="true" dir="ltr">
                <span className="absolute inset-y-0 rounded-full bg-[var(--burgundy)]/70" style={{ left: `${start}%`, width: `${Math.min(length, 100 - start)}%` }} />
                {start + length > 100 && <span className="absolute inset-y-0 left-0 rounded-full bg-[var(--burgundy)]/70" style={{ width: `${start + length - 100}%` }} />}
                <span className="absolute inset-y-[-2px] w-0.5 bg-[var(--ink)]" style={{ left: `${(h / 24) * 100}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-xs text-muted">{t('Shown in your time. Approximate: hours shift with daylight saving and holidays.')}</p>
    </div>
  );
}

function Ring({ percent, label }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid size-28 shrink-0 place-items-center">
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgb(250 247 242 / 0.2)" strokeWidth="8" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--ivory)" strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - percent / 100)} style={{ transition: 'stroke-dashoffset 0.8s ease' }} />
      </svg>
      <span className="text-center">
        <b className="block font-display text-2xl">{percent}%</b>
        <span className="text-[11px] opacity-80">{label}</span>
      </span>
    </div>
  );
}

function StatCard({ Icon, label, value, note, to }) {
  const { t } = useI18n();
  return (
    <Link to={to} className="glass lift block h-full p-5">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted">
        <Icon className="size-4" aria-hidden="true" />
        {t(label)}
      </p>
      <p className="mt-2 text-lg font-semibold leading-snug">{value}</p>
      {note && <p className="mt-1 text-sm text-muted">{note}</p>}
    </Link>
  );
}

export default function Dashboard() {
  const { t } = useI18n();
  usePageMeta('Dashboard', 'Your MKPips dashboard.');
  const { data } = useClient();
  const site = useSiteData();
  const { done } = useHow2SellProgress();
  const { stops, current } = flatten(data.journeys);
  const stopsDone = stops.filter((s) => s.doneAt).length;
  const sellPercent = Math.round((done.size / modules.length) * 100);
  const learningCount = site.data?.learning?.length ?? 0;
  const tip = tips[Math.floor(Date.now() / 86_400_000) % tips.length];
  const first = data.client.name.split(' ')[0];

  return (
    <div className="pt-6 pb-10">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-[var(--burgundy)] p-6 text-[var(--ivory)] md:p-8">
        <div className="pointer-events-none absolute -end-20 -bottom-24 size-72 rounded-full bg-[var(--ivory)]/6 blur-2xl" aria-hidden="true" />
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-semibold md:text-4xl">{t('Hello, {name}', { name: first })} 👋</h1>
            <p className="mt-2 text-[var(--ivory)]/85">{t('Keep going on your journey.')}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/learning" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--ivory)] px-5 text-sm font-semibold text-[var(--burgundy)]">
                {t('Continue learning')}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link to="/how2sell" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--ivory)]/40 px-5 text-sm font-semibold">
                <Megaphone className="size-4" aria-hidden="true" />
                {t('How2Sell course')}
              </Link>
            </div>
          </div>
          <Ring percent={sellPercent} label={t('How2Sell')} />
        </div>
      </Reveal>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          Icon={Route}
          label="My Journey"
          to="/account"
          value={stops.length ? t('{done} of {n} stops', { done: stopsDone, n: stops.length }) : t('No service yet')}
          note={stops.length ? null : t('Add a service to see your roadmap.')}
        />
        <StatCard Icon={Flag} label="Next stop" to="/account" value={current ? t(current.title) : t('Nothing waiting')} note={current ? t(current.serviceTitle) : null} />
        <StatCard Icon={Megaphone} label="How2Sell" to="/how2sell" value={t('{done} of {n} modules', { done: done.size, n: modules.length })} />
        <StatCard Icon={GraduationCap} label="Learn2Trade" to="/learning" value={learningCount ? t('{n} videos, eBooks and webinars', { n: learningCount }) : t('Videos, eBooks and webinars')} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <MarketSessions />
        <div className="glass h-full p-5">
          <h2 className="flex items-center gap-2 font-semibold">
            <Lightbulb className="size-4" aria-hidden="true" />
            {t('Tip of the day')}
          </h2>
          <p className="mt-3 leading-relaxed">{t(tip)}</p>
          <div className="mt-5 border-t border-line pt-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold">
              <BookOpen className="size-4" aria-hidden="true" />
              {t('Need a hand?')}
            </h3>
            <p className="mt-1 text-sm text-muted">{t('Book a free call to talk through brokers, your account or the IB programme.')}</p>
            <Button to="/book" className="mt-4 !min-h-11 !py-2">{t('Book a call')}</Button>
          </div>
        </div>
      </div>

      <h2 className="mt-10 text-xl font-semibold">{t('Explore')}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tabs.map((tab, i) => (
          <Reveal key={tab.id} delay={i * 0.05}>
            <Link to={tab.to} className="glass lift group block h-full overflow-hidden !p-0">
              <SwapImage images={tab.images} every={4000 + i * 600} className="aspect-[16/10] w-full" />
              <div className="p-5">
                <p className="eyebrow">{t(tab.label)}</p>
                <p className="mt-1.5 font-semibold leading-snug">{t(tab.title)}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold">
                  {t('Open')} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <p className="mt-10 text-center text-xs leading-relaxed text-muted">
        {t('For learning only. MKPips does not give investment advice. CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.')}
      </p>
    </div>
  );
}
