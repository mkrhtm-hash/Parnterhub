import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, CircleCheck, CircleX, Clock, Lightbulb, Scale } from 'lucide-react';
import { PageHeader, Reveal } from '../components/ui/Primitives';
import { SwapImage } from '../components/landing/OrbitGallery';
import { usePageMeta } from '../hooks/usePageMeta';
import { useT } from '../i18n/I18nContext';
import { doList, dontList, modules } from '../data/how2sell';
import { tabs } from '../data/tabs';

const KEY = 'mkpips-how2sell-done';

/** Modules the reader has marked done, kept in this browser. */
export function useHow2SellProgress() {
  const [done, setDone] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(KEY) || '[]'));
    } catch {
      return new Set();
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify([...done]));
    } catch {
      /* Storage can be blocked; progress then lasts for this visit only. */
    }
  }, [done]);
  const toggle = (id) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  return { done, toggle };
}

function Module({ module, index, open, onOpen, done, onToggle }) {
  const t = useT();
  return (
    <li className={`glass !rounded-3xl transition ${open ? 'ring-2 ring-blue/25' : ''}`}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`m-${module.id}`}
          onClick={onOpen}
          className="flex w-full items-center gap-4 p-5 text-start md:p-6"
        >
          <span
            className={`grid size-11 shrink-0 place-items-center rounded-2xl font-display text-lg font-semibold ${done ? 'bg-[var(--burgundy)] text-[var(--ivory)]' : 'bg-blue/10 text-blue'}`}
            aria-hidden="true"
          >
            {done ? <Check className="size-5" strokeWidth={3} /> : index + 1}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-lg font-semibold leading-snug">{t(module.title)}</span>
            <span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
              <Clock className="size-3.5" aria-hidden="true" />
              {t('{n} min read', { n: module.minutes })}
              {done && <span className="ms-2 rounded-full bg-blue/10 px-2 py-0.5 font-semibold text-blue">{t('Done')}</span>}
            </span>
          </span>
          <ChevronDown className={`size-5 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`m-${module.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="border-t border-line px-5 pt-5 pb-6 md:px-6">
              <p className="leading-relaxed text-muted">{t(module.summary)}</p>
              <ul className="mt-4 grid gap-2.5">
                {module.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--burgundy)]" aria-hidden="true" />
                    {t(p)}
                  </li>
                ))}
              </ul>
              <div className="mt-5 rounded-2xl border border-line bg-[var(--bg-2)] p-4">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
                  <Lightbulb className="size-4" aria-hidden="true" />
                  {t(module.exampleLabel)}
                </p>
                <p className="mt-2 text-sm leading-relaxed">{t(module.example)}</p>
              </div>
              <button
                type="button"
                onClick={onToggle}
                aria-pressed={done}
                className={`mt-5 inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition ${done ? 'border border-line text-ink' : 'bg-brand'}`}
              >
                <CircleCheck className="size-4" aria-hidden="true" />
                {done ? t('Marked as done') : t('Mark as done')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function HowToSell() {
  const t = useT();
  usePageMeta('How2Sell', 'A short course for IBs and introducers: knowing what you introduce, finding the right people, the first conversation, handling objections and following up, within the rules.');
  const { done, toggle } = useHow2SellProgress();
  const [open, setOpen] = useState(modules[0].id);
  const tab = tabs.find((x) => x.id === 'sell');
  const percent = Math.round((done.size / modules.length) * 100);

  return (
    <>
      <PageHeader
        eyebrow="How2Sell"
        title="Introduce clients the right way."
        intro="Seven short modules for introducing brokers (IBs) and anyone who refers clients to a broker. Each one has example wording you can adapt."
      />

      <section className="shell grid gap-6 pb-12 lg:grid-cols-[1fr_20rem]">
        <div>
          <Reveal className="relative overflow-hidden rounded-[2rem]">
            <SwapImage images={tab.images} className="aspect-[21/9] w-full" />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-[#33001a]/85 to-transparent p-5 md:p-7">
              <div className="w-full text-[var(--ivory)]">
                <p className="text-sm font-semibold">{t('Your progress')}</p>
                <div className="mt-2 flex items-center gap-3">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--ivory)]/25" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label={t('Your progress')}>
                    <div className="h-full rounded-full bg-[var(--ivory)] transition-all" style={{ width: `${percent}%` }} />
                  </div>
                  <span className="text-sm font-semibold">{t('{done} of {n}', { done: done.size, n: modules.length })}</span>
                </div>
              </div>
            </div>
          </Reveal>

          <ol className="mt-6 grid gap-3">
            {modules.map((m, i) => (
              <Module
                key={m.id}
                module={m}
                index={i}
                open={open === m.id}
                onOpen={() => setOpen(open === m.id ? null : m.id)}
                done={done.has(m.id)}
                onToggle={() => toggle(m.id)}
              />
            ))}
          </ol>
        </div>

        <aside className="grid h-fit gap-4 lg:sticky lg:top-24">
          <div className="glass p-5">
            <h2 className="flex items-center gap-2 font-semibold">
              <CircleCheck className="size-5" aria-hidden="true" />
              {t('Always')}
            </h2>
            <ul className="mt-3 grid gap-2 text-sm">
              {doList.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{t(x)}</li>)}
            </ul>
          </div>
          <div className="glass p-5">
            <h2 className="flex items-center gap-2 font-semibold">
              <CircleX className="size-5" aria-hidden="true" />
              {t('Never')}
            </h2>
            <ul className="mt-3 grid gap-2 text-sm">
              {dontList.map((x) => <li key={x} className="flex gap-2"><CircleX className="mt-0.5 size-4 shrink-0 opacity-70" aria-hidden="true" />{t(x)}</li>)}
            </ul>
          </div>
          <p className="flex gap-2 rounded-2xl border border-dashed border-line p-4 text-xs leading-relaxed text-muted">
            <Scale className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {t('How2Sell is general training, not legal advice. Check the rules in your country and your partner agreement with the broker before you promote any financial product.')}
          </p>
        </aside>
      </section>
    </>
  );
}
