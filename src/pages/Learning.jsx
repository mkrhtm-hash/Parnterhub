import { useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, useLocation, useParams } from 'react-router-dom';
import { BookOpen, CalendarDays, ChartCandlestick, Check, ChevronDown, Clock, Download, PlayCircle, Presentation, Search, SearchX, X } from 'lucide-react';
import Button from '../components/ui/Button';
import OpinionForm from '../components/learning/OpinionForm';
import LearningPathway from '../components/learning/LearningPathway';
import Book from './Book';
import { Block } from './Ebook';
import Calculators from '../components/learning/Calculators';
import MarketWidget from '../components/learning/MarketWidget';
import { findLesson, glossary } from '../data/lessons';
import { learningGroups, LearningNav, StartTrading } from '../components/learning/LearningNav';
import { IconTile, PageHeader, Reveal } from '../components/ui/Primitives';
import { expertSessions } from '../../shared/expertSessions';
import { usePageMeta } from '../hooks/usePageMeta';
import { useCompliance, useSiteData } from '../context/SiteDataContext';
import { useI18n } from '../i18n/I18nContext';

const sections = learningGroups.flatMap((g) => g.items).filter((i) => i.slug);

const kinds = {
  video: { label: 'Video', Icon: PlayCircle, tone: 'blue' },
  ebook: { label: 'eBook', Icon: BookOpen, tone: 'green' },
  webinar: { label: 'Webinar', Icon: Presentation, tone: 'red' },
};

const expertTopics = [
  'How a market such as gold, oil or a major currency pair tends to move, and why',
  'Reading an economic calendar and what big announcements can do to prices',
  'Spreads, swaps, leverage and margin, worked through with examples',
  'Questions from your own learning so far',
];

const expertSteps = [
  'Choose a session price, pick a day and time, and tell us what you want to cover.',
  'We email you to confirm the slot and how to pay.',
  'Your slot is booked once payment is received. Nothing is charged on this website.',
];

function ExpertIntro() {
  const { t } = useI18n();
  return (
    <Reveal className="glass mb-5 grid gap-6 p-6 md:grid-cols-[auto_1fr] md:p-8">
      <IconTile icon={ChartCandlestick} tone="green" />
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h2 className="text-2xl font-semibold">{t('A paid one-to-one session with a market expert')}</h2>
          <p className="rounded-full border border-green/50 bg-green/10 px-4 py-1.5 text-sm font-semibold text-green">
            {t('From {price} per session', { price: expertSessions[0].price })}
          </p>
        </div>
        <p className="mt-2 leading-relaxed text-muted">{t('Tell us what you want to understand and an experienced member of our team will walk you through it on a call, in plain English.')}</p>
        <h3 className="mt-5 text-xs font-semibold text-ink">{t('How booking works')}</h3>
        <ol className="mt-2 grid gap-2 text-sm text-muted sm:grid-cols-3">
          {expertSteps.map((step, i) => (
            <li key={step} className="flex gap-2">
              <span className="bg-brand grid size-5 shrink-0 place-items-center rounded-full text-xs font-semibold">{i + 1}</span>
              {t(step)}
            </li>
          ))}
        </ol>
        <h3 className="mt-5 text-xs font-semibold text-ink">{t('You could cover')}</h3>
        <ul className="mt-2 grid gap-2 text-sm text-muted sm:grid-cols-2">
          {expertTopics.map((topic) => (
            <li key={topic} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-blue" aria-hidden="true" />
              {t(topic)}
            </li>
          ))}
        </ul>
        <p className="mt-5 rounded-2xl border border-line bg-[var(--glass)] p-4 text-xs leading-relaxed text-muted">{t('Sessions are for education only. We will not tell you what to buy or sell, when to trade or how much to invest, and nothing said on the call is investment advice.')}</p>
      </div>
    </Reveal>
  );
}

const webinarDate = (value, locale) =>
  new Date(value).toLocaleString(locale, { dateStyle: 'medium', timeStyle: 'short' });

/** Turns a YouTube or Vimeo page link into its embeddable address. Other links play as a video file. */
function embedUrl(link) {
  const url = new URL(link, window.location.origin);
  const host = url.hostname.replace(/^www\./, '');
  if (host === 'youtu.be') return `https://www.youtube-nocookie.com/embed/${url.pathname.slice(1)}`;
  if (host === 'youtube.com' || host === 'm.youtube.com') {
    const id = url.searchParams.get('v') ?? url.pathname.split('/').pop();
    return `https://www.youtube-nocookie.com/embed/${id}`;
  }
  if (host === 'vimeo.com') return `https://player.vimeo.com/video/${url.pathname.split('/').pop()}?dnt=1`;
  return null;
}

function VideoDialog({ video, onClose }) {
  const ref = useRef(null);
  const embed = embedUrl(video.url);
  const { t, lang } = useI18n();
  // Our own videos come in English, Urdu and Arabic versions, each narrated in its own language.
  const src = lang !== 'en' && video.url.startsWith('/videos/') ? video.url.replace(/\.mp4$/, `.${lang}.mp4`) : video.url;

  useEffect(() => {
    ref.current.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="video-title"
      className="m-auto w-[min(60rem,calc(100vw-1.5rem))] rounded-3xl border border-line text-ink shadow-2xl backdrop:bg-[#06122e]/70 backdrop:backdrop-blur-sm"
      style={{ background: 'var(--bg-2)' }}
    >
      <div className="flex items-center justify-between gap-3 p-4 md:p-5">
        <h2 id="video-title" className="text-lg font-semibold md:text-xl">{video.title}</h2>
        <button type="button" onClick={onClose} aria-label={t('Close video')} className="grid size-11 shrink-0 place-items-center rounded-full border border-line hover:border-blue/60">
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
      <div className="aspect-video bg-[#06122e]">
        {embed ? (
          <iframe src={embed} title={video.title} className="size-full" allow="encrypted-media; picture-in-picture; fullscreen" />
        ) : (
          <video key={src} src={src} poster={src.replace(/\.mp4$/, '.jpg')} controls preload="metadata" className="size-full" />
        )}
      </div>
      <p className="px-4 py-3 text-xs leading-relaxed text-muted md:px-5">
        {t('The narration in our videos is computer-generated. General education only, not investment advice.')}
      </p>
    </dialog>
  );
}

function LessonCard({ item, onPlay }) {
  const { label, Icon, tone } = kinds[item.kind];
  const { t, locale } = useI18n();
  const isPast = item.startsAt && new Date(item.startsAt) < new Date();
  const when = item.kind === 'webinar' && item.startsAt ? webinarDate(item.startsAt, locale) : item.lengthLabel;
  return (
    <article className="glass lift flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <IconTile icon={Icon} tone={tone} />
        <p className="text-end text-xs font-medium text-muted">
          {t(label)} · {item.level}
        </p>
      </div>
      <h2 className="mt-5 text-xl font-semibold">{item.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>

      <h3 className="mt-5 text-xs font-semibold text-ink">{t('What you will learn')}</h3>
      <ul className="mt-2 mb-6 grid gap-2 text-sm text-muted">
        {item.topics.map((topic) => (
          <li key={topic} className="flex gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-blue" aria-hidden="true" />
            {topic}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center justify-between gap-3">
        {when ? (
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <Clock className="size-3.5" aria-hidden="true" />
            {when}
          </span>
        ) : (
          <span />
        )}
        {!item.url && (
          <span className="inline-flex min-h-11 items-center rounded-full border border-dashed border-green/60 bg-green/10 px-4 text-xs font-medium text-green">{t(item.kind === 'webinar' ? 'Date to be announced' : 'Coming soon')}</span>
        )}
        {item.url && item.kind === 'video' && (
          <Button onClick={() => onPlay(item)} className="!min-h-11 !py-2">
            <PlayCircle className="size-4" aria-hidden="true" />
            {t('Watch')}
          </Button>
        )}
        {item.url?.startsWith('/') && item.kind === 'ebook' && (
          <Button to={item.url} className="!min-h-11 !py-2">
            <BookOpen className="size-4" aria-hidden="true" />
            {t('Read eBook')}
          </Button>
        )}
        {item.url && !item.url.startsWith('/') && item.kind !== 'video' && (
          <Button href={item.url} className="!min-h-11 !py-2">
            {item.kind === 'ebook' && <Download className="size-4" aria-hidden="true" />}
            {t(item.kind === 'ebook' ? 'Read eBook' : isPast ? 'Watch recording' : 'Register')}
            <span className="sr-only">{t('(opens in a new tab)')}</span>
          </Button>
        )}
      </div>
    </article>
  );
}

function Lesson({ id }) {
  const { tr } = useI18n();
  const lesson = useMemo(() => tr(findLesson(id)), [tr, id]);
  return (
    <article className="glass p-6 md:p-10">
      <h2 className="text-2xl font-semibold md:text-3xl">{lesson.title}</h2>
      <p className="mt-2 leading-relaxed text-muted">{lesson.subtitle}</p>
      <div className="max-w-3xl">
        {lesson.blocks.map((block, i) => <Block key={i} block={block} />)}
      </div>
    </article>
  );
}

function Glossary() {
  const { t, tr } = useI18n();
  const entries = useMemo(() => tr(glossary), [tr]);
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const shown = q ? entries.filter((e) => `${e.term} ${e.meaning}`.toLowerCase().includes(q)) : entries;
  return (
    <div className="glass p-6 md:p-8">
      <h2 className="text-2xl font-semibold">{t('Glossary')}</h2>
      <p className="mt-1 text-sm text-muted">{t('Trading words explained in plain language.')}</p>
      <label className="relative mt-5 block max-w-md">
        <span className="sr-only">{t('Search the glossary')}</span>
        <Search className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-faint" aria-hidden="true" />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('Search, for example margin')} className="field !ps-9" />
      </label>
      {shown.length === 0 ? (
        <p className="mt-6 text-sm text-muted">{t('No matching words.')}</p>
      ) : (
        <dl className="mt-6 grid gap-x-8 md:grid-cols-2">
          {shown.map((e) => (
            <div key={e.term} className="border-t border-line py-3.5">
              <dt className="font-semibold">{e.term}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">{e.meaning}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

function SectionTitle({ title, intro }) {
  const { t } = useI18n();
  return (
    <div className="mb-5">
      <h2 className="text-2xl font-semibold">{t(title)}</h2>
      {intro && <p className="mt-1 text-sm leading-relaxed text-muted">{t(intro)}</p>}
    </div>
  );
}

export default function Learning() {
  const { learning } = useSiteData().data;
  const { notAdvice } = useCompliance();
  const { section: slug } = useParams();
  const section = sections.find((s) => s.slug === slug);
  const { t } = useI18n();
  usePageMeta(section ? `${t(section.label)} | ${t('Learn2Trade')}` : 'Learn2Trade', 'A step-by-step learning pathway with videos, ebooks and webinars on brokers, CFDs, leverage and trading costs, plus one-to-one sessions with a market expert.');
  const [video, setVideo] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setMenuOpen(false), [pathname]);

  if (!section) return <Navigate to="/learning/start-here" replace />;
  const shown = learning.filter((item) => item.kind === section.kind);

  return (
    <>
      <PageHeader
        eyebrow="Learn2Trade"
        title="Understand it before you trade it."
        intro="Short videos, ebooks and webinars in plain English. Each one shows what you will learn before you start."
      />

      <section className="shell">
        {/* From xl up, the site's left sidebar shows these learning tools. Below that, they open from this menu. */}
        <div className="mb-6 xl:hidden">
          <button type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)} className="glass flex min-h-12 w-full items-center justify-between gap-3 px-4 text-sm font-semibold">
            <span className="flex items-center gap-2.5"><section.Icon className="size-[1.125rem] text-blue" aria-hidden="true" />{t(section.label)}</span>
            <span className="flex items-center gap-1.5 text-muted">{t('Menu')}<ChevronDown className={`size-4 transition-transform ${menuOpen ? 'rotate-180' : ''}`} aria-hidden="true" /></span>
          </button>
          {menuOpen && <div className="glass mt-2 p-3"><LearningNav onNavigate={() => setMenuOpen(false)} /></div>}
        </div>

        <div>
          <div className="min-w-0">
            {slug === 'start-here' ? (
            <LearningPathway />
          ) : section.lesson ? (
            <Lesson id={slug} />
          ) : slug === 'glossary' ? (
            <Glossary />
          ) : slug === 'calculators' ? (
            <>
              <SectionTitle title="Calculators" intro="Work out position size, pip value, margin and profit or loss before you trade." />
              <Calculators />
            </>
          ) : slug === 'live-charts' ? (
            <>
              <SectionTitle title="Live charts" intro="Follow gold, currencies and indices on a live chart. Use the symbol search to change the market." />
              <MarketWidget kind="chart" />
            </>
          ) : slug === 'economic-calendar' ? (
            <>
              <SectionTitle title="Economic calendar" intro="Upcoming reports and announcements that can move prices. Check it before you trade." />
              <MarketWidget kind="calendar" />
            </>
          ) : slug === 'market-expert' ? (
            <>
              <ExpertIntro />
              <Book expert />
            </>
          ) : !section.kind ? (
            <OpinionForm />
          ) : shown.length === 0 ? (
            <div className="glass p-10 text-center md:p-14">
              <SearchX className="mx-auto size-8 text-green" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-semibold">{t('Nothing here yet')}</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">{t('New lessons will appear here as soon as they are ready.')}</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {shown.map((item) => (
                <Reveal key={item.id}>
                  <LessonCard item={item} onPlay={setVideo} />
                </Reveal>
              ))}
            </div>
          )}

        <p className="mt-6 text-xs leading-relaxed text-faint">{notAdvice}</p>
        <div className="mt-8 xl:hidden"><StartTrading /></div>

        {slug !== 'market-expert' && <Reveal className="glass mt-10 flex flex-col items-center gap-5 p-7 text-center md:p-10">
          <div>
            <h2 className="text-2xl font-semibold">{t('Still unsure where to begin?')}</h2>
            <p className="mt-2 leading-relaxed text-muted">{t('Tell us your experience and we will point you to the right starting place.')}</p>
          </div>
          <Button to="/book" className="shrink-0">
            <CalendarDays className="size-4" aria-hidden="true" />
            {t('Book a call')}
          </Button>
        </Reveal>}
          </div>
        </div>
      </section>

      {video && <VideoDialog video={video} onClose={() => setVideo(null)} />}
    </>
  );
}
