import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BadgeCheck, Check, Circle, Play } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { useI18n } from '../../i18n/I18nContext';

const stops = ['Register free', 'Learn the basics', 'Talk to us', 'Get a broker shortlist'];

function greeting(hour) {
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

/**
 * The hero's right-hand card: a preview of what a member sees after registering (journey roadmap, the broker we
 * work with, a lesson). Everything on it is a real feature; it shows no client names, balances or results.
 * Decorative for screen readers, which get one sentence instead.
 */
export default function HeroPanel() {
  const { t, lang } = useI18n();
  const { status, data } = useSiteData();
  const reduced = useReducedMotion();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const broker = status === 'ready' ? data.brokers?.[0] : null;
  const regulators = broker ? [...new Set(broker.licences.map((l) => l.regulator))].join(' · ') : '';
  const time = now.toLocaleTimeString(lang === 'en' ? 'en-GB' : lang, { hour: '2-digit', minute: '2-digit' });
  const enter = (delay) => (reduced ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.5 } });

  return (
    <div className="relative">
      <p className="sr-only">{t('A preview of the member area: your journey roadmap, the regulated broker we work with, and free lessons.')}</p>
      <div aria-hidden="true" className="rounded-[1.6rem] border border-line bg-[var(--white)]/90 p-4 text-start shadow-[0_30px_80px_-30px_rgb(11_31_75/0.45)] backdrop-blur sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="" className="size-7" />
            <span className="font-display text-sm font-semibold">TradeStep</span>
          </div>
          <span className="rounded-full bg-[var(--bg-2)] px-2.5 py-1 text-[0.65rem] font-semibold tracking-wide text-muted uppercase">{t('Member preview')}</span>
        </div>

        <div className="mt-4 flex items-end justify-between gap-3 rounded-2xl bg-[var(--navy)] p-4 text-[var(--white)]">
          <div>
            <p className="font-latin font-display text-3xl leading-none font-light" dir="ltr">{time}</p>
            <p className="mt-2 text-xs text-[var(--white)]/75">{t(greeting(now.getHours()))}</p>
          </div>
          <div className="text-end">
            <p className="text-[0.65rem] tracking-wide text-[var(--white)]/60 uppercase">{t('Your journey')}</p>
            <p className="mt-1 text-sm font-semibold">{t('Step 2 of 4')}</p>
          </div>
        </div>

        <ul className="mt-4 space-y-2">
          {stops.map((stop, i) => (
            <motion.li key={stop} {...enter(0.3 + i * 0.12)} className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5">
              <span className={`grid size-6 shrink-0 place-items-center rounded-full ${i === 0 ? 'bg-[var(--navy)] text-[var(--white)]' : i === 1 ? 'border-2 border-[var(--navy)]' : 'border border-line text-faint'}`}>
                {i === 0 ? <Check className="size-3.5" /> : <Circle className={`size-2 ${i === 1 ? 'fill-[var(--navy)]' : 'fill-current'}`} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block truncate text-sm ${i < 2 ? 'font-semibold' : 'text-muted'}`}>{t(stop)}</span>
                {i === 1 && (
                  <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-[var(--bg-2)]">
                    <motion.span className="block h-full rounded-full bg-[var(--navy)]" initial={{ width: reduced ? '60%' : '0%' }} animate={{ width: '60%' }} transition={{ delay: 0.9, duration: 1.2, ease: 'easeOut' }} />
                  </span>
                )}
              </span>
              <span className="text-[0.65rem] font-semibold text-muted">{i === 0 ? t('Done') : i === 1 ? t('In progress') : ''}</span>
            </motion.li>
          ))}
        </ul>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <motion.div {...enter(0.85)} className="rounded-xl bg-[var(--bg-2)] p-3">
            <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold tracking-wide text-muted uppercase">
              <BadgeCheck className="size-3.5" /> {t('Regulated broker')}
            </p>
            <p className="mt-1.5 truncate text-sm font-semibold">{broker?.name || 'Neomarkets'}</p>
            <p className="mt-0.5 truncate text-[0.7rem] text-muted" dir="ltr">{regulators || '\u00a0'}</p>
          </motion.div>
          <motion.div {...enter(0.95)} className="rounded-xl bg-[var(--bg-2)] p-3">
            <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold tracking-wide text-muted uppercase">
              <Play className="size-3.5" /> {t('Video')}
            </p>
            <p className="mt-1.5 truncate text-sm font-semibold">{t('Leverage and margin')}</p>
            <p className="mt-0.5 truncate text-[0.7rem] text-muted">English · اردو · العربية</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
