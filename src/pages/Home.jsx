import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, BriefcaseBusiness, Compass, Eye, GraduationCap, HandCoins, Handshake, LogIn, Megaphone, Route, TriangleAlert, UserPlus } from 'lucide-react';
import HeroPanel from '../components/landing/HeroPanel';
import RegisterCard from '../components/landing/RegisterCard';
import ServiceNetwork from '../components/landing/ServiceNetwork';
import { TabPopup } from '../components/landing/TabPopup';
import { isBlank, PlaceholderText, Reveal } from '../components/ui/Primitives';
import { usePageMeta } from '../hooks/usePageMeta';
import { useCompliance, useSiteData } from '../context/SiteDataContext';
import { useClient } from '../context/ClientContext';
import { tabs } from '../data/tabs';
import { useI18n } from '../i18n/I18nContext';

/** Small label above a heading: a dot, then the text. */
function Eyebrow({ children, light = false, className = '' }) {
  return (
    <p className={`flex items-center gap-2 text-sm font-medium ${light ? 'text-[var(--white)]/75' : 'text-muted'} ${className}`}>
      <span className={`size-1.5 rounded-full ${light ? 'bg-[var(--white)]' : 'bg-[var(--navy)]'}`} aria-hidden="true" />
      {children}
    </p>
  );
}

const services = [
  { id: 'partners', label: 'Partners/IB', to: '/partners', Icon: Handshake, place: 'start-2 -top-14' },
  { id: 'services', label: 'Services', to: '/services', Icon: BriefcaseBusiness, place: 'end-0 -top-9' },
  { id: 'learn', label: 'Learn2Trade', to: '/learning', Icon: GraduationCap, place: 'start-[34%] -bottom-16' },
  { id: 'sell', label: 'How2Sell', to: '/how2sell', Icon: Megaphone, place: '-start-2 -bottom-9' },
  { id: 'journey', label: 'Your journey', to: '/dashboard', Icon: Route, place: 'end-0 -bottom-10' },
];

/** 1. Bright header: the services network behind the headline, and a preview of the member area with the services wired around it. */
function Hero() {
  const { t } = useI18n();
  const { status } = useClient();
  const reduced = useReducedMotion();
  const member = status === 'signedIn';
  const boxRef = useRef(null);
  const chipRefs = useRef({});
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const anchorsRef = useRef([]);
  const hotRef = useRef(null);
  const [hot, setHot] = useState(null);
  const tiltX = useSpring(0, { stiffness: 120, damping: 18 });
  const tiltY = useSpring(0, { stiffness: 120, damping: 18 });

  // Centres of the service labels, in px inside the header, so the network can wire lines into them.
  const measure = useCallback(() => {
    const box = boxRef.current?.getBoundingClientRect();
    if (!box) return;
    anchorsRef.current = services.flatMap((s) => {
      const el = chipRefs.current[s.id];
      if (!el || !el.offsetParent) return [];
      const r = el.getBoundingClientRect();
      return [{ id: s.id, x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top, hot: s.id === hotRef.current }];
    });
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(boxRef.current);
    const late = setTimeout(measure, 800);
    return () => {
      observer.disconnect();
      clearTimeout(late);
    };
  }, [measure]);

  const onMove = (e) => {
    const box = boxRef.current.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    pointerRef.current = { x, y, active: true };
    measure();
    let nearest = null;
    let best = 150;
    for (const a of anchorsRef.current) {
      const d = Math.hypot(a.x - x, a.y - y);
      if (d < best) [best, nearest] = [d, a.id];
    }
    if (nearest !== hotRef.current) {
      hotRef.current = nearest;
      setHot(nearest);
      for (const a of anchorsRef.current) a.hot = a.id === nearest;
    }
    if (!reduced) {
      tiltY.set((x / box.width - 0.5) * 8);
      tiltX.set(-(y / box.height - 0.5) * 6);
    }
  };
  const onLeave = () => {
    pointerRef.current = { ...pointerRef.current, active: false };
    hotRef.current = null;
    setHot(null);
    for (const a of anchorsRef.current) a.hot = false;
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section className="shell pt-4 md:pt-6">
      <div
        ref={boxRef}
        onPointerMove={e => e.pointerType === 'mouse' && onMove(e)}
        onPointerLeave={onLeave}
        className="relative isolate overflow-hidden rounded-[2rem] border border-line bg-[linear-gradient(155deg,#ffffff_0%,#f1f5fc_55%,#e4ecf9_100%)]"
      >
        <ServiceNetwork pointerRef={pointerRef} anchorsRef={anchorsRef} reduced={reduced} className="absolute inset-0 -z-10 size-full" />
        <div className="absolute -end-40 -top-40 -z-10 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(11_31_75/0.10),transparent_65%)]" aria-hidden="true" />

        <div className="grid items-center gap-12 p-6 pb-12 sm:p-10 sm:pb-14 md:p-14 lg:min-h-[40rem] lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="text-center lg:text-start">
            <Eyebrow className="justify-center lg:justify-start">{t('Free to join · FX and CFD broker introducer')}</Eyebrow>
            <h1 className="mt-4 font-bold tracking-wide text-[var(--navy)] uppercase">
              <span className="block text-[2rem] leading-[1.06] sm:text-5xl md:text-[3.4rem]">{t('Find the right broker.')}</span>
              <span className="mt-4 block text-[1.35rem] leading-tight italic opacity-80 sm:mt-5 sm:text-3xl md:text-[2.3rem]">{t('Learn to trade. Learn to sell.')}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg lg:mx-0">
              {t('We introduce you to regulated brokers that suit you, and teach you how trading and introducing clients really work. Register once, free, and every section opens.')}
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              {member ? (
                <Link to="/dashboard" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--navy)] px-7 text-sm font-semibold text-[var(--white)] shadow-lg shadow-[#0b1f4b]/20">
                  {t('Go to my dashboard')} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              ) : (
                <>
                  <a href="#register" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--navy)] px-7 text-sm font-semibold text-[var(--white)] shadow-lg shadow-[#0b1f4b]/20">
                    <UserPlus className="size-4" aria-hidden="true" /> {t('Register free')}
                  </a>
                  <Link to="/account?mode=signin" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--navy)]/30 bg-[var(--white)]/70 px-7 text-sm font-semibold text-[var(--navy)] hover:bg-[var(--white)]">
                    <LogIn className="size-4" aria-hidden="true" /> {t('Sign in')}
                  </Link>
                </>
              )}
            </div>
            <ul className="mt-8 flex flex-wrap justify-center gap-2 sm:hidden">
              {services.map(({ id, label, to, Icon }) => (
                <li key={id}>
                  <Link to={to} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-[var(--white)] px-3.5 text-xs font-semibold shadow-sm">
                    <Icon className="size-3.5" aria-hidden="true" /> {t(label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto my-6 w-full max-w-md sm:my-16 lg:max-w-[27rem]">
            <motion.div style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1200 }}>
              <HeroPanel />
            </motion.div>
            <ul className="hidden sm:block">
              {services.map(({ id, label, to, Icon, place }, n) => (
                <li key={id} className={`absolute z-10 ${place}`}>
                  <motion.div
                    animate={reduced ? undefined : { y: [0, -7, 0] }}
                    transition={{ duration: 4 + n * 0.7, repeat: Infinity, ease: 'easeInOut', delay: n * 0.4 }}
                  >
                    <Link
                      ref={(el) => (chipRefs.current[id] = el)}
                      to={to}
                      className={`relative inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold shadow-[0_10px_30px_-12px_rgb(11_31_75/0.5)] transition duration-300 ${hot === id ? 'scale-110 border-[var(--navy)] bg-[var(--navy)] text-[var(--white)]' : 'border-line bg-[var(--white)] text-[var(--navy)] hover:border-[var(--navy)]'}`}
                    >
                      {hot === id && <span className="absolute inset-0 animate-ping rounded-full border border-[var(--navy)]/40" aria-hidden="true" />}
                      <Icon className="size-4" aria-hidden="true" /> {t(label)}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Moves the cursor light over .glow cards and leans .tilt cards towards the cursor (see index.css). */
function useCursorEffects() {
  useEffect(() => {
    let tilted = null;
    const reset = () => {
      if (!tilted) return;
      tilted.style.setProperty('--rx', '0deg');
      tilted.style.setProperty('--ry', '0deg');
      tilted = null;
    };
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const glow = e.target.closest?.('.glow');
      if (glow) {
        const r = glow.getBoundingClientRect();
        glow.style.setProperty('--gx', `${e.clientX - r.left}px`);
        glow.style.setProperty('--gy', `${e.clientY - r.top}px`);
      }
      const tilt = e.target.closest?.('.tilt');
      if (tilt !== tilted) reset();
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        tilt.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
        tilt.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 8}deg`);
        tilted = tilt;
      }
    };
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', reset);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', reset);
    };
  }, []);
}

/** 2. About: one clear statement of what TradeStep is. */
function About() {
  const { t } = useI18n();
  return (
    <section className="shell py-16 md:py-24">
      <Reveal className="mx-auto max-w-3xl text-center">
        <Eyebrow className="justify-center">{t('About TradeStep')}</Eyebrow>
        <h2 className="mt-4 text-3xl leading-tight font-semibold md:text-[2.6rem]">{t('A broker introducer and a free academy, in one place.')}</h2>
        <p className="mt-5 leading-relaxed text-muted">
          {t('TradeStep helps people choose a regulated FX and CFD broker that accepts clients from their country, and explains costs and risks in plain words before anyone opens an account. Our free academy teaches new traders the basics, and teaches introducers how to refer clients honestly.')}
        </p>
        <p className="mt-6 text-xs font-bold tracking-wider text-[var(--navy)] uppercase">{t('What we value')}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{t('Honesty, plain words, regulated brokers and no pressure.')}</p>
        <Link to="/about" className="mt-6 inline-flex items-center gap-1.5 border-b border-[var(--navy)] pb-1 text-sm font-semibold">
          {t('Discover more about us')} <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
        </Link>
      </Reveal>
      <Reveal className="mt-10 md:mt-14">
        <img src="/tabs/team-hd.webp" alt="" loading="lazy" className="tilt aspect-[16/9] w-full rounded-[2rem] object-cover object-[center_30%] sm:aspect-[12/5]" />
      </Reveal>
    </section>
  );
}

/** 3. What we stand for: vision, mission, and how we are paid. */
function StandFor() {
  const { t } = useI18n();
  const compliance = useCompliance();
  const items = [
    { Icon: Eye, title: 'Vision', text: 'Every new trader starts with a regulated broker and a clear picture of the risks.' },
    { Icon: Compass, title: 'Mission', text: 'Introduce clients to brokers that suit them, explain costs and risks in plain words, and teach introducers to refer people honestly.' },
    { Icon: HandCoins, title: 'How we are paid', text: compliance.compensationDisclosure },
  ];
  return (
    <section className="shell pb-16 md:pb-24">
      <Reveal className="glow rounded-[2rem] border border-line bg-[var(--bg-2)] p-7 md:p-12">
        <h2 className="text-center text-3xl font-semibold md:text-4xl">{t('What we stand for')}</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {items.map(({ Icon, title, text }) => (
            <div key={title} className="text-center">
              <p className="flex flex-col items-center gap-3 text-lg font-semibold">
                <span className="grid size-9 place-items-center rounded-xl border border-line bg-[var(--white)]">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {t(title)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t(text)}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/** 4. What you get: the four sections as staggered photo cards. Each opens its pop-up card. */
function WhatYouGet() {
  const { t } = useI18n();
  const [open, setOpen] = useState(null);
  return (
    <section className="shell pb-16 md:pb-24">
      <Reveal className="text-center">
        <Eyebrow className="justify-center">{t('What you get when you register')}</Eyebrow>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl leading-tight font-semibold md:text-[2.6rem]">{t('Four sections, one free account.')}</h2>
        <a href="#register" className="bg-brand mt-6 inline-flex min-h-11 items-center gap-2 rounded-full px-6 text-sm font-semibold">
          {t('Register free')} <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
        </a>
      </Reveal>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tabs.map((tab, i) => (
          <Reveal as="li" key={tab.id} delay={i * 0.06} className={i % 2 ? 'lg:mt-16' : ''}>
            <button
              type="button"
              onClick={() => setOpen(tab)}
              aria-haspopup="dialog"
              className="glow glow-light tilt group relative block aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] text-start text-[var(--white)] sm:aspect-[4/5]"
            >
              <img src={tab.hero} alt="" loading="lazy" style={tab.heroFocus ? { objectPosition: tab.heroFocus } : undefined} className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-b from-[#030a1c]/55 via-transparent via-40% to-[#030a1c]/80" aria-hidden="true" />
              <span className="absolute inset-x-0 top-0 p-5">
                <span className="block text-xl font-semibold">{t(tab.label)}</span>
              </span>
              <span className="absolute inset-x-0 bottom-0 p-5">
                <span className="block text-sm leading-snug text-[var(--white)]/90">{t(tab.title)}</span>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold">
                  {t('See what is inside')} <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180" aria-hidden="true" />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </ul>
      {createPortal(<AnimatePresence>{open && <TabPopup tab={open} onClose={() => setOpen(null)} />}</AnimatePresence>, document.body)}
    </section>
  );
}

const steps = [
  { title: 'Register free', text: 'Create your account in two minutes. Every section opens straight away.' },
  { title: 'Learn the basics', text: 'Use Learn2Trade to understand leverage, margin, costs and risk before you trade with real money.' },
  { title: 'Talk to us', text: 'Book a free call. Tell us where you live, what you want to trade and what has gone wrong before.' },
  { title: 'Get a broker shortlist', text: 'You get a short list of regulated brokers with reasons and licence details you can check yourself. Whether to open an account is your decision.' },
];

/** 5. How it works: a dark panel you step through, one step at a time. */
function Steps() {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const go = (d) => setI((n) => (n + d + steps.length) % steps.length);
  return (
    <section className="shell pb-16 md:pb-24">
      <Reveal className="glow glow-light relative overflow-hidden rounded-[2rem] bg-[var(--navy)] p-7 text-[var(--white)] md:p-12">
        <div className="flex flex-col items-center gap-5 text-center">
          <div>
            <Eyebrow light className="justify-center">{t('How it works')}</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{t('Your path with TradeStep')}</h2>
          </div>
          <div className="flex gap-2" dir="ltr">
            <button type="button" onClick={() => go(-1)} aria-label={t('Previous step')} className="grid size-11 place-items-center rounded-xl border border-[var(--white)]/30 hover:bg-[var(--white)]/10">
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t('Next step')} className="grid size-11 place-items-center rounded-xl border border-[var(--white)]/30 hover:bg-[var(--white)]/10">
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mx-auto mt-8 grid min-h-[11rem] max-w-3xl items-end gap-6 md:grid-cols-[auto_1fr] md:gap-12">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="font-latin font-display text-[5.5rem] leading-none font-light md:text-[8rem]"
              dir="ltr"
            >
              0{i + 1}
            </motion.p>
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="max-w-xl pb-3" aria-live="polite">
              <p className="text-2xl font-semibold">{t(steps[i].title)}</p>
              <p className="mt-2 leading-relaxed text-[var(--white)]/80">{t(steps[i].text)}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <ol className="mt-8 grid grid-cols-4 border-t border-[var(--white)]/20">
          {steps.map((s, n) => (
            <li key={s.title}>
              <button type="button" onClick={() => setI(n)} aria-label={t(s.title)} aria-current={n === i ? 'step' : undefined} className="relative w-full pt-4 text-start">
                <span className={`absolute -top-px start-0 h-0.5 transition-all duration-500 ${n === i ? 'w-full bg-[var(--white)]' : 'w-0'}`} aria-hidden="true" />
                <span className={`block text-xs font-semibold sm:text-sm ${n === i ? 'text-[var(--white)]' : 'text-[var(--white)]/55'}`}>
                  <span className="sm:hidden" dir="ltr">0{n + 1}</span>
                  <span className="hidden sm:inline">{t(s.title)}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

/** 6. In numbers: only figures we can stand behind. */
function Numbers() {
  const { t } = useI18n();
  const { status, data } = useSiteData();
  const years = status === 'ready' && data.stats?.years ? data.stats.years : 15;
  const items = [
    [`${years}+`, 'years in the industry'],
    ['4', 'sections to explore'],
    ['7', 'How2Sell modules'],
    ['3', 'languages'],
    ['0', 'cost to join'],
  ];
  return (
    <section className="shell pb-16 md:pb-24">
      <Reveal className="glow glow-light rounded-[2rem] bg-[#06122e] p-7 text-[var(--white)] md:p-12">
        <div className="mx-auto max-w-2xl text-center">
          <div>
            <Eyebrow light className="justify-center">{t('In numbers')}</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{t('TradeStep at a glance')}</h2>
          </div>
          <p className="mt-4 leading-relaxed text-[var(--white)]/80">
            {t('No promises about profits. Just experience in the industry, a free academy in three languages, and introductions to regulated brokers.')}
          </p>
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-y-8 text-center sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-[var(--white)]/15 rtl:lg:divide-x-reverse">
          {items.map(([n, label]) => (
            <div key={label} className="lg:px-4">
              <dd className="font-latin font-display text-4xl font-light md:text-5xl" dir="ltr">{n}</dd>
              <dt className="mt-2 text-xs text-[var(--white)]/70">{t(label)}</dt>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

/** 7. Register: photo panel beside the sign-up form. */
function Register() {
  const { t } = useI18n();
  return (
    <section className="shell">
      <div className="glow grid gap-5 rounded-[2rem] border border-line bg-[var(--bg-2)] p-3 md:grid-cols-[0.9fr_1.1fr] md:p-4">
        <div className="relative isolate flex min-h-[18rem] overflow-hidden rounded-[1.5rem] text-[var(--white)]">
          <img src="/tabs/register-hd.webp" alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover object-[87%_center]" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#030a1c]/85 via-[#030a1c]/20 via-45% to-transparent" aria-hidden="true" />
          <div className="mt-auto p-6 text-center md:p-8">
            <Eyebrow light className="justify-center">{t('Register')}</Eyebrow>
            <h2 className="mt-3 text-3xl leading-tight font-semibold">{t('Start today. It is free.')}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--white)]/85">
              {t('One account opens Learn2Trade, How2Sell, Partners/IB and your own journey roadmap. Prefer to talk first? Register, then book a free call.')}
            </p>
          </div>
        </div>
        <RegisterCard />
      </div>
    </section>
  );
}

/** The landing page, in the order a visitor needs it: what this is, what you get, how it works, then sign up. */
export default function Home() {
  usePageMeta();
  useCursorEffects();
  const compliance = useCompliance();
  const { t } = useI18n();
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

      <Hero />
      <About />
      <StandFor />
      <WhatYouGet />
      <Steps />
      <Numbers />
      <Register />
    </>
  );
}
