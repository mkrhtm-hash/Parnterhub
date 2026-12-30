import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays, ChartLine, Compass, Globe, GraduationCap, Handshake, LifeBuoy, Megaphone, ShieldCheck, TriangleAlert, UserPlus } from 'lucide-react';
import LandingHero from '../components/landing/LandingHero';
import NetworkCanvas from '../components/hero/NetworkCanvas';
import HubVisual from '../components/hero/HubVisual';
import Button from '../components/ui/Button';
import Accordion from '../components/ui/Accordion';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import { IconTile, isBlank, PlaceholderText, Reveal, SampleBadge, SectionHeading } from '../components/ui/Primitives';
import { CardSkeleton, DataError } from '../components/ui/DataState';
import { usePageMeta } from '../hooks/usePageMeta';
import { useCompliance, useSiteData } from '../context/SiteDataContext';
import { weDo, weDont } from '../data/staticContent';
import StanceList from '../components/ui/StanceList';
import { useI18n } from '../i18n/I18nContext';

const rise = {
  hidden: { opacity: 0, y: 22 },
  show: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.09, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } }),
};

const services = [
  { Icon: Compass, title: 'Broker selection', text: 'A shortlist built around where you live, what you trade and what matters to you.' },
  { Icon: Handshake, title: 'Account opening', text: 'Know what documents to expect and what each step means before you start.' },
  { Icon: ChartLine, title: 'Conditions review', text: 'Spreads, commissions, leverage and execution, compared in plain English.' },
  { Icon: LifeBuoy, title: 'Ongoing support', text: 'Someone to call later, including help escalating an issue with your broker.' },
];

function Stats() {
  const { status, data } = useSiteData();
  const { t } = useI18n();
  if (status === 'error') return <DataError compact />;
  if (status === 'loading') {
    return (
      <div role="status" aria-label={t('Loading')} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <CardSkeleton className="!rounded-2xl" />
        <CardSkeleton className="!rounded-2xl" />
        <CardSkeleton className="!rounded-2xl" />
      </div>
    );
  }
  const { stats } = data;
  const items = [
    { Icon: CalendarDays, value: stats.years, suffix: '+', label: t('years of experience') },
    { Icon: ShieldCheck, value: stats.partners, label: t('regulated broker partners'), sample: stats.usingSampleData },
    { Icon: Globe, value: stats.jurisdictions, label: t('regulatory jurisdictions covered'), sample: stats.usingSampleData },
  ];
  return (
    <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {items.map(({ Icon, value, suffix, label, sample }) => (
        <div key={label} className="glass lift !rounded-2xl p-5">
          <div className="flex items-center justify-between gap-2">
            <Icon className="size-5 text-blue" aria-hidden="true" />
            {sample && <SampleBadge />}
          </div>
          <dd className="text-brand mt-3 font-display text-4xl font-semibold">
            <AnimatedCounter value={value} suffix={suffix} />
          </dd>
          <dt className="mt-1 text-sm text-muted">{label}</dt>
        </div>
      ))}
    </dl>
  );
}

function Faqs() {
  const { status, data } = useSiteData();
  if (status === 'error') return <DataError compact />;
  if (status === 'loading') return <CardSkeleton />;
  return <Accordion items={data.faqs} />;
}

export default function Home() {
  usePageMeta();
  const compliance = useCompliance();
  const { t, ti } = useI18n();
  return (
    <>
      <div className="border-b border-line bg-red/8">
          <p className="shell flex gap-2 py-2.5 text-xs leading-relaxed">
            <TriangleAlert className="mt-px size-4 shrink-0 text-red" aria-hidden="true" />
            <span>
              {compliance.riskWarning}{' '}
              {!isBlank(compliance.retailLossPercent) && (
                <>
                  <PlaceholderText text={`${compliance.retailLossPercent}%`} /> {compliance.retailLossSentence}{' '}
                </>
              )}
              <Link to="/risk-disclosure" className="font-medium whitespace-nowrap underline underline-offset-2">{t('Full risk disclosure')}</Link>
            </span>
          </p>
      </div>


      <LandingHero />

      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <NetworkCanvas />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />
        </div>

        <div className="shell grid items-center gap-8 pt-8 pb-10 md:pt-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-6 lg:pt-14 lg:pb-14">
          <div>
            <motion.p custom={0} variants={rise} initial="hidden" animate="show" className="eyebrow mb-4">
              {t('MKPips · FX and CFD broker consultancy')}
            </motion.p>
            <motion.h1 custom={1} variants={rise} initial="hidden" animate="show" className="text-[2.45rem] leading-[1.06] font-semibold sm:text-6xl lg:text-[4.1rem]">
              {ti('The right broker starts with the {em}', { em: <span className="text-brand">{t('right partner.')}</span> })}
            </motion.h1>
            <motion.p custom={2} variants={rise} initial="hidden" animate="show" className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {t('Access trusted, regulated FX and CFD brokers, guided by 15+ years of industry experience.')}
            </motion.p>
            <motion.div custom={3} variants={rise} initial="hidden" animate="show" className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button to="/book">
                <CalendarDays className="size-4" aria-hidden="true" />
                {t('Book a Free Consultation')}
              </Button>
              <Button href="#register" variant="ghost" target={undefined} rel={undefined}>
                <UserPlus className="size-4" aria-hidden="true" />
                {t('Register free')}
              </Button>
            </motion.div>
          </div>
          <div className="hidden lg:block">
            <HubVisual />
          </div>
        </div>

        <div className="shell pb-14">
          <Stats />
        </div>
      </section>

      <section className="shell py-14 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="What we do" title="Experience you can talk to, not just a list of brokers." />
          <Reveal>
            <Link to="/services" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue">
              {t('All services')} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.07} className="glass lift p-6">
              <IconTile icon={Icon} tone={['blue', 'green', 'red'][i % 3]} />
              <h3 className="mt-5 text-lg font-semibold">{t(title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t(text)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell pb-14 md:pb-24">
        <Reveal className="glass relative overflow-hidden p-6 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow mb-3">{t('Straight talk')}</p>
              <h2 className="text-3xl leading-tight font-semibold md:text-4xl">{t('Know exactly where we stand.')}</h2>
              <p className="mt-4 leading-relaxed text-muted">
                {compliance.compensationDisclosure} {compliance.notAdvice}
              </p>
              <Button to="/how-it-works" variant="ghost" className="mt-6">{t('How it works')}</Button>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="mb-3 text-sm font-semibold text-blue">{t('We do')}</h3>
                <StanceList items={weDo.slice(0, 4)} kind="do" />
              </div>
              <div>
                <h3 className="mb-3 text-sm font-semibold text-red">{t("We don't")}</h3>
                <StanceList items={weDont} kind="dont" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="shell grid gap-4 pb-14 md:grid-cols-2 md:pb-24">
        <Reveal>
          <Link to="/how2sell" className="glass lift group block h-full p-7 md:p-10">
            <IconTile icon={Megaphone} />
            <h2 className="mt-6 text-2xl font-semibold md:text-3xl">{t('Introduce clients the right way.')}</h2>
            <p className="mt-3 leading-relaxed text-muted">{t('How2Sell: seven short modules for IBs and introducers, with example wording and the rules to follow.')}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue">
              {t('Open How2Sell')} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
        <Reveal delay={0.08}>
          <Link to="/learning" className="glass lift group block h-full p-7 md:p-10">
            <IconTile icon={GraduationCap} tone="green" />
            <h2 className="mt-6 text-2xl font-semibold md:text-3xl">{t('Learn the basics before you risk real money.')}</h2>
            <p className="mt-3 leading-relaxed text-muted">{t('Short videos and ebooks, each showing exactly what you will learn.')}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-green">
              {t('Open Learn2Trade')} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
      </section>

      <section id="faq" className="shell scroll-mt-24">
        <SectionHeading eyebrow="FAQ" title="The questions people ask first." />
        <Reveal className="mt-8">
          <Faqs />
        </Reveal>
      </section>

      <section className="shell pt-14 md:pt-24">
        <Reveal className="glass relative overflow-hidden p-8 text-center md:p-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(36rem_18rem_at_50%_110%,var(--glow-1),transparent_70%)]" aria-hidden="true" />
          <h2 className="text-3xl leading-tight font-semibold md:text-5xl">{t('Start with a conversation.')}</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">{t('Tell us what you trade and what has gone wrong before. You will get a straight answer, with no obligation to open an account.')}</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/book">
              <CalendarDays className="size-4" aria-hidden="true" />
              {t('Book a Free Consultation')}
            </Button>
            <Button href="#register" variant="ghost" target={undefined} rel={undefined}>{t('Register free')}</Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
