import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Lightbulb, Lock, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LogoMark } from '../ui/Logo';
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

const RADIUS = 38; // % of the gallery, from the centre to each bubble

/**
 * Four photo bubbles that circle the MKPips mark. Hovering pauses the orbit; choosing a bubble pops up
 * a card with the tab's introduction and an example.
 */
export default function OrbitGallery() {
  const t = useT();
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="orbit group relative mx-auto aspect-square w-full max-w-[26rem]" dir="ltr">
        <div className="absolute inset-[12%] rounded-full border border-[var(--ivory)]/25" aria-hidden="true" />
        <div className="absolute inset-[27%] rounded-full border border-dashed border-[var(--ivory)]/20" aria-hidden="true" />
        <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="grid size-[30%] place-items-center rounded-full bg-[var(--ivory)] shadow-[0_0_60px_-10px_rgb(250_247_242/0.6)]"
          >
            <span className="flex flex-col items-center gap-0.5">
              <LogoMark className="size-10" />
              <span className="font-latin font-display text-sm font-bold text-[var(--burgundy)]">MKPips</span>
            </span>
          </motion.div>
        </div>

        <ul className="orbit-spin absolute inset-0">
          {tabs.map((tab, i) => {
            const angle = (i / tabs.length) * 2 * Math.PI - Math.PI / 2;
            return (
              <li
                key={tab.id}
                className="absolute"
                style={{ left: `${50 + RADIUS * Math.cos(angle)}%`, top: `${50 + RADIUS * Math.sin(angle)}%`, transform: 'translate(-50%, -50%)' }}
              >
                <div className="orbit-counter">
                <motion.button
                  type="button"
                  onClick={() => setOpen(tab)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ y: { duration: 3.2 + i * 0.4, repeat: Infinity, ease: 'easeInOut' } }}
                  className="flex flex-col items-center gap-1.5 focus-visible:outline-[var(--ivory)]"
                  aria-haspopup="dialog"
                >
                  <SwapImage
                    images={i % 2 ? [...tab.images].reverse() : tab.images}
                    every={3600 + i * 500}
                    className="size-20 rounded-full border-[3px] border-[var(--ivory)] shadow-xl sm:size-24"
                  />
                  <span className="rounded-full bg-[var(--ivory)] px-3 py-1 text-xs font-bold whitespace-nowrap text-[var(--burgundy)] shadow">{t(tab.label)}</span>
                </motion.button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="mt-2 text-center text-xs text-[var(--ivory)]/75">{t('Tap a bubble to see what is inside.')}</p>
      {createPortal(<AnimatePresence>{open && <TabPopup tab={open} onClose={() => setOpen(null)} />}</AnimatePresence>, document.body)}
    </>
  );
}
