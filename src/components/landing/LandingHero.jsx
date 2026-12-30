import { motion } from 'framer-motion';
import { BookOpenCheck, Handshake, Megaphone, Route, ShieldCheck } from 'lucide-react';
import OrbitGallery from './OrbitGallery';
import RegisterCard from './RegisterCard';
import { useI18n } from '../../i18n/I18nContext';

const features = [
  { Icon: Handshake, text: 'Introductions to regulated FX and CFD brokers' },
  { Icon: BookOpenCheck, text: 'Learn2Trade: videos, eBooks and lessons for new traders' },
  { Icon: Megaphone, text: 'How2Sell: a course for IBs and introducers' },
  { Icon: Route, text: 'Your own journey roadmap, stop by stop' },
];

const chips = [
  ['4', 'areas to explore'],
  ['7', 'How2Sell modules'],
  ['3', 'languages'],
  ['0', 'cost to join'],
];

/** The top of the landing page: the burgundy panel with the orbit gallery, beside the sign-up card. */
export default function LandingHero() {
  const { t, ti } = useI18n();
  return (
    <section className="shell grid items-start gap-6 pt-6 pb-12 md:pt-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8 lg:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative overflow-hidden rounded-[2rem] bg-[var(--burgundy)] p-6 text-[var(--ivory)] shadow-[var(--shadow)] md:p-10"
      >
        <div className="pointer-events-none absolute -end-24 -top-24 size-72 rounded-full bg-[var(--ivory)]/6 blur-2xl" aria-hidden="true" />
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ivory)]/30 px-3 py-1 text-xs font-semibold">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          {t('Free to join')}
        </span>
        <h1 className="hero-glow mt-5 text-[1.9rem] leading-[1.08] font-bold tracking-wide uppercase sm:text-[2.6rem]">
          {ti('Find the right broker. {em}', { em: <span className="italic opacity-90">{t('Learn to trade. Learn to sell.')}</span> })}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--ivory)]/85">
          {t('MKPips introduces clients to regulated brokers and runs a free academy for traders and introducers. Register once and every tab opens.')}
        </p>

        <div className="mt-6">
          <OrbitGallery />
        </div>

        <ul className="mt-6 flex flex-wrap gap-2">
          {chips.map(([n, label]) => (
            <li key={label} className="rounded-xl border border-[var(--ivory)]/25 bg-[var(--ivory)]/8 px-3 py-2 text-sm">
              <b className="font-display text-base">{n}</b> {t(label)}
            </li>
          ))}
        </ul>
        <ul className="mt-6 grid gap-3">
          {features.map(({ Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-sm">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--ivory)]/12">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              {t(text)}
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
        className="lg:sticky lg:top-24"
      >
        <RegisterCard />
      </motion.div>
    </section>
  );
}
