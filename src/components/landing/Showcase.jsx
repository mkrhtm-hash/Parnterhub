import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Lightbulb, Lock, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { tabs } from '../../data/tabs';
import { useT } from '../../i18n/I18nContext';
import { useClient } from '../../context/ClientContext';

/** Cross-fades through a tab's photos, so each card stays alive. */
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

const STEP = 5000; // ms each picture stays on screen (also in index.css, for reduced motion)

/**
 * One cinematic picture at a time, looping through the four tabs. Each frame slowly pushes in (Ken Burns),
 * then cross-fades to the next. A glass caption sits on the picture and story-style bars at the top show the
 * timing; hovering or focusing pauses it. Choosing the picture pops up the tab's introduction card.
 */
export default function Showcase() {
  const t = useT();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = () => setActive((n) => (n + 1) % tabs.length);
  const current = tabs[active];
  const still = paused || Boolean(open);

  return (
    <>
      <div
        className="cine relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {/* Soft glow behind the frame, tinted by the panel. */}
        <div className="pointer-events-none absolute -inset-3 rounded-[2.2rem] bg-[var(--ivory)]/10 blur-2xl" aria-hidden="true" />

        <div className="cine-frame relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-[#1a000d] sm:aspect-[16/10]">
          <AnimatePresence initial={false}>
            <motion.img
              key={current.id}
              src={current.hero}
              alt=""
              decoding="async"
              initial={{ opacity: 0, scale: reduced ? 1 : 1.16, x: reduced ? 0 : active % 2 ? '-2%' : '2%' }}
              animate={{
                opacity: 1,
                scale: reduced ? 1 : 1.03,
                x: 0,
                transition: { opacity: { duration: 1.2, ease: 'easeOut' }, default: { duration: (STEP + 1200) / 1000, ease: 'linear' } },
              }}
              exit={{ opacity: 0, transition: { duration: 1.2, ease: 'easeIn' } }}
              className="absolute inset-0 size-full object-cover"
            />
          </AnimatePresence>
          {/* Preload the rest so each cross-fade is instant. */}
          <div className="hidden" aria-hidden="true">
            {tabs.map((tab) => <img key={tab.id} src={tab.hero} alt="" />)}
          </div>

          {/* Cinematic grade: vignette, letterbox shade and a glass sheen. */}
          <div className="cine-vignette pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="cine-sheen pointer-events-none absolute inset-0" aria-hidden="true" />

          {/* The whole picture opens the card. */}
          <button
            type="button"
            onClick={() => setOpen(current)}
            aria-haspopup="dialog"
            aria-label={t('Open {tab}', { tab: t(current.label) })}
            className="absolute inset-0 z-[1] focus-visible:outline-[var(--ivory)] focus-visible:-outline-offset-4"
          />

          {/* Story bars: each fills over STEP; when it finishes the next picture comes in. */}
          <ol className="absolute inset-x-4 top-4 z-[2] grid grid-cols-4 gap-2" dir="ltr">
            {tabs.map((tab, i) => (
              <li key={tab.id}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={t(tab.label)}
                  aria-current={i === active ? 'true' : undefined}
                  className="group block w-full pt-1 pb-2 text-start"
                >
                  <span className="block h-[3px] overflow-hidden rounded-full bg-[var(--ivory)]/25">
                    {i < active && <span className="block h-full w-full bg-[var(--ivory)]" />}
                    {i === active && (
                      <span
                        key={`${active}`}
                        onAnimationEnd={next}
                        className="cine-fill block h-full bg-[var(--ivory)]"
                        style={{ animationDuration: `${STEP}ms`, animationPlayState: still ? 'paused' : 'running' }}
                      />
                    )}
                  </span>
                  <span className={`mt-1.5 hidden truncate text-[0.65rem] font-semibold tracking-wide uppercase transition-opacity sm:block sm:text-[0.7rem] ${i === active ? 'text-[var(--ivory)]' : 'text-[var(--ivory)]/55 group-hover:text-[var(--ivory)]/85'}`}>
                    {t(tab.label)}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          {/* Glass caption. */}
          <div className="cine-glass pointer-events-none absolute inset-x-3 bottom-3 z-[2] rounded-2xl p-4 sm:inset-x-4 sm:bottom-4 sm:p-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="flex items-end justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-latin text-[0.7rem] font-semibold tracking-[0.2em] text-[var(--ivory)]/70" dir="ltr">
                    0{active + 1} / 0{tabs.length}
                  </p>
                  <p className="cine-emboss mt-1 font-display text-2xl leading-none font-bold tracking-wide uppercase sm:text-3xl">{t(current.label)}</p>
                  <p className="mt-2 line-clamp-2 text-sm leading-snug text-[var(--ivory)]/85">{t(current.title)}</p>
                </div>
                <span className="cine-pill inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold whitespace-nowrap text-[var(--ivory)]">
                  {t('Tap to open')}
                  <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      {createPortal(<AnimatePresence>{open && <TabPopup tab={open} onClose={() => setOpen(null)} />}</AnimatePresence>, document.body)}
    </>
  );
}
