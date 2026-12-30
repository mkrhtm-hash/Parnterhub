import { motion } from 'framer-motion';
import { FlaskConical } from 'lucide-react';
import { useT } from '../../i18n/I18nContext';

/** Fades content up as it scrolls into view. */
export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const Component = motion[as];
  return (
    <Component
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}
      className={className}
    >
      {children}
    </Component>
  );
}

// Plain-string eyebrows, titles and intros are translated here, so pages can pass English.
export function SectionHeading({ eyebrow, title, intro, align = 'center', as: Heading = 'h2', className = '' }) {
  const centered = align === 'center';
  const t = useT();
  const tx = (v) => (typeof v === 'string' ? t(v) : v);
  return (
    <Reveal className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && <p className="eyebrow mb-3">{tx(eyebrow)}</p>}
      <Heading className="text-3xl font-semibold leading-[1.12] md:text-5xl">{tx(title)}</Heading>
      {intro && <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">{tx(intro)}</p>}
    </Reveal>
  );
}

export function PageHeader({ eyebrow, title, intro, children }) {
  return (
    <header className="shell pt-10 pb-8 md:pt-20 md:pb-14">
      <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
      {children}
    </header>
  );
}

export function SampleBadge({ className = '' }) {
  const t = useT();
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border border-dashed border-green/60 bg-green/10 px-2.5 py-0.5 text-xs font-medium text-green ${className}`}>
      <FlaskConical className="size-3" aria-hidden="true" />
      {t('Sample data')}
    </span>
  );
}

/** Removes unfilled [blanks] from database text, so visitors never see them. */
export const withoutBlanks = (text) =>
  String(text ?? '')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([.,;:])/g, '$1')
    .trim();

/** True when nothing real is left once the blanks are removed, for example "[XX]%". */
export const isBlank = (text) => !/[\p{L}\p{N}]/u.test(withoutBlanks(text));

/** Prints database text without its unfilled [blanks]. Filled-in text shows as normal. */
export function PlaceholderText({ text }) {
  return withoutBlanks(text);
}

export function IconTile({ icon: Icon, tone = 'blue' }) {
  const tones = {
    blue: 'bg-blue/12 text-blue',
    green: 'bg-green/12 text-green',
    red: 'bg-red/12 text-red',
  };
  return (
    <span className={`inline-flex size-11 shrink-0 items-center justify-center rounded-2xl ${tones[tone]}`}>
      <Icon className="size-5" aria-hidden="true" />
    </span>
  );
}
