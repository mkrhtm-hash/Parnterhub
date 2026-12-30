import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Lightbulb, Lock, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { tabs } from '../../data/tabs';
import { useT } from '../../i18n/I18nContext';
import { useClient } from '../../context/ClientContext';

/** Cross-fades through a tab's photos, so each bubble and card stays alive. */
export function SwapImage({ images, every = 4200, className = '', alt = '' }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (images.length < 2) return undefined;
    const timer = setInterval(() => setI((n) => (n + 1) % images.length), every);
    return () => clearInterval(timer);
  }, [images, every]);
  return (
    <span className={`relative block overflow-hidden ${className}`}>
      <AnimatePresence initial={false}>
        <motion.img
          key={images[i]}
          src={images[i]}
          alt={alt}
          loading="lazy"
          decoding="async"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="absolute inset-0 size-full object-cover"
        />
      </AnimatePresence>
    </span>
  );
}

function TabPopup({ tab, onClose }) {
  const t = useT();
  const { status } = useClient();
  const member = status === 'signedIn';
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[70] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button type="button" aria-label={t('Close')} onClick={onClose} className="absolute inset-0 bg-[#33001a]/60 backdrop-blur-sm" />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`tab-${tab.id}-title`}
        initial={{ scale: 0.6, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-[2rem] border border-line bg-[var(--ivory)] text-ink shadow-2xl"
      >
        <SwapImage images={tab.images} className="aspect-[16/9] w-full" />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t('Close')}
          className="absolute end-3 top-3 grid size-10 place-items-center rounded-full bg-[var(--ivory)] text-[var(--burgundy)] shadow"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
        <div className="p-6 md:p-7">
          <p className="eyebrow">{t(tab.label)}</p>
          <h3 id={`tab-${tab.id}-title`} className="mt-2 text-2xl font-semibold leading-tight">{t(tab.title)}</h3>
          <p className="mt-3 leading-relaxed text-muted">{t(tab.intro)}</p>
          <ul className="mt-4 grid gap-1.5 text-sm">
            {tab.points.map((p) => (
              <li key={p} className="flex items-start gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--burgundy)]" aria-hidden="true" />
                {t(p)}
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-2xl border border-line bg-[var(--bg-2)] p-4">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
              <Lightbulb className="size-4" aria-hidden="true" />
              {t('Example')}
            </p>
            <p className="mt-2 text-sm leading-relaxed">{t(tab.example)}</p>
          </div>
          {member ? (
            <Link to={tab.to} className="bg-brand mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold">
              {t('Open {tab}', { tab: t(tab.label) })}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          ) : (
            <a href="#register" onClick={onClose} className="bg-brand mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold">
              <Lock className="size-4" aria-hidden="true" />
              {t('Register free to open {tab}', { tab: t(tab.label) })}
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

const RADIUS = 35; // % of the gallery, from the centre to each bubble
const STEP = 2800; // ms each bubble stays in the spotlight

/**
 * Four photo bubbles on a ring. They light up one after another in a loop; the centre shows the one in
 * the spotlight. Hovering or focusing pauses the loop; choosing a bubble pops up its introduction card.
 */
export default function OrbitGallery() {
  const t = useT();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || open) return undefined;
    const timer = setInterval(() => setActive((n) => (n + 1) % tabs.length), STEP);
    return () => clearInterval(timer);
  }, [paused, open]);

  const current = tabs[active];
  return (
    <>
      <div
        className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[24rem]"
        dir="ltr"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="absolute inset-[15%] rounded-full border border-[var(--ivory)]/25" aria-hidden="true" />
        <div className="absolute inset-[31%] rounded-full border border-dashed border-[var(--ivory)]/20" aria-hidden="true" />

        {/* Centre: the tab in the spotlight. */}
        <div className="absolute inset-0 grid place-items-center">
          <button
            type="button"
            onClick={() => setOpen(current)}
            aria-haspopup="dialog"
            className="grid size-[31%] place-items-center rounded-full bg-[var(--ivory)] p-2 text-center text-[var(--burgundy)] shadow-[0_0_60px_-10px_rgb(250_247_242/0.7)] focus-visible:outline-[var(--ivory)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={current.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col items-center gap-0.5"
              >
                <span className="font-display text-sm font-bold leading-tight sm:text-base">{t(current.label)}</span>
                <span className="text-[0.65rem] font-semibold opacity-75">{t('Tap to open')}</span>
              </motion.span>
            </AnimatePresence>
          </button>
        </div>

        <ul className="absolute inset-0">
          {tabs.map((tab, i) => {
            const angle = (i / tabs.length) * 2 * Math.PI - Math.PI / 2;
            const on = i === active;
            return (
              <li
                key={tab.id}
                className="absolute w-[24%]"
                style={{ left: `${50 + RADIUS * Math.cos(angle)}%`, top: `${50 + RADIUS * Math.sin(angle)}%`, transform: 'translate(-50%, -50%)', zIndex: on ? 2 : 1 }}
              >
                <motion.button
                  type="button"
                  onClick={() => setOpen(tab)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  animate={reduced ? { opacity: on ? 1 : 0.6 } : { scale: on ? 1.14 : 0.9, opacity: on ? 1 : 0.6 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                  className="relative block w-full focus-visible:outline-[var(--ivory)]"
                  aria-haspopup="dialog"
                  aria-label={t(tab.label)}
                >
                  <SwapImage
                    images={i % 2 ? [...tab.images].reverse() : tab.images}
                    every={3600 + i * 500}
                    className={`aspect-square w-full rounded-full border-[3px] border-[var(--ivory)] transition-shadow duration-500 ${on ? 'shadow-[0_0_0_5px_rgb(250_247_242/0.25),0_0_40px_rgb(250_247_242/0.45)]' : 'shadow-xl'}`}
                  />
                  <span className="absolute inset-x-0 -bottom-2 mx-auto w-max rounded-full bg-[var(--ivory)] px-2.5 py-0.5 text-[0.7rem] font-bold whitespace-nowrap text-[var(--burgundy)] shadow">
                    {t(tab.label)}
                  </span>
                </motion.button>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="mt-3 text-center text-xs text-[var(--ivory)]/75">{t('Tap a bubble to see what is inside.')}</p>
      {createPortal(<AnimatePresence>{open && <TabPopup tab={open} onClose={() => setOpen(null)} />}</AnimatePresence>, document.body)}
    </>
  );
}
