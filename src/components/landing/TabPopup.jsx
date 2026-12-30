import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Lightbulb, Lock, X } from 'lucide-react';
import { Link } from 'react-router-dom';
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

/** Pop-up card with a tab's photo, introduction, points and example. Render it inside AnimatePresence. */
export function TabPopup({ tab, onClose }) {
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
