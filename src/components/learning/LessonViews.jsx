import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowLeftRight, ArrowRight, Award, Brain, ChartArea, ChartCandlestick, ChartColumn, ChevronDown, CircleCheck,
  Coins, ExternalLink, Gauge, GitCompareArrows, Globe, GraduationCap, Landmark, Layers, ListChecks, Maximize2, Newspaper,
  NotebookPen, Receipt, Ruler, Scale, Search, ShieldCheck, Spline, Waves, X,
} from 'lucide-react';
import { Block } from '../../pages/Ebook';
import { useI18n } from '../../i18n/I18nContext';
import { useClient } from '../../context/ClientContext';
import { glossary, sources as sourceList } from '../../data/lessons';
import { courses, coursesByLevel, findCourse } from '../../data/courses';

/* ---------- Shared pieces ---------- */

export function LessonHeader({ Icon, title, subtitle }) {
  return (
    <div className="mb-6 flex items-start gap-4">
      {Icon && (
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-blue/10 text-blue">
          <Icon className="size-6" aria-hidden="true" />
        </span>
      )}
      <div>
        <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
        {subtitle && <p className="mt-1 leading-relaxed text-muted">{subtitle}</p>}
      </div>
    </div>
  );
}

export function Sources({ ids }) {
  const { t } = useI18n();
  if (!ids?.length) return null;
  return (
    <div className="mt-6 rounded-2xl border border-line bg-[var(--glass)] p-5">
      <h3 className="text-xs font-semibold tracking-wide text-faint uppercase">{t('Sources')}</h3>
      <ul className="mt-2 grid gap-1.5 text-sm">
        {ids.map((id) => (
          <li key={id}>
            <a href={sourceList[id].url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-blue hover:underline">
              {t(sourceList[id].label)}
              <ExternalLink className="size-3.5" aria-hidden="true" />
              <span className="sr-only">{t('(opens in a new tab)')}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs leading-relaxed text-faint">{t('Sources checked in January 2027. Written in our own words for general education, not investment advice.')}</p>
    </div>
  );
}

/** Multiple-choice questions. A wrong pick shows why and can be changed. `onPass` runs once all are right. */
export function Quiz({ questions, title = 'Quick check', onPass }) {
  const { t } = useI18n();
  const [picked, setPicked] = useState({});
  const right = questions.filter((qq, i) => picked[i] === qq.answer).length;
  const done = right === questions.length;
  const passed = useRef(false);
  useEffect(() => {
    if (done && !passed.current) {
      passed.current = true;
      onPass?.();
    }
  }, [done, onPass]);

  return (
    <section className="glass p-6 md:p-8" aria-label={t(title)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">{t(title)}</h3>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${done ? 'bg-[#16a34a]/12 text-[#15803d]' : 'bg-blue/10 text-blue'}`}>
          {t('{n} of {total} correct', { n: right, total: questions.length })}
        </span>
      </div>
      <ol className="mt-4 grid gap-5">
        {questions.map((qq, i) => {
          const choice = picked[i];
          const answered = choice !== undefined;
          const correct = choice === qq.answer;
          return (
            <li key={qq.q} className="rounded-2xl border border-line p-4 md:p-5">
              <p className="font-semibold">
                <span className="me-2 text-blue">{i + 1}.</span>
                {qq.q}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {qq.options.map((opt, j) => {
                  const chosen = choice === j;
                  const tone = chosen ? (correct ? 'border-[#16a34a] bg-[#16a34a]/10 text-[#15803d]' : 'border-[#dc2626] bg-[#dc2626]/8 text-[#b91c1c]') : 'border-line hover:border-blue/60';
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={correct}
                      aria-pressed={chosen}
                      onClick={() => setPicked((p) => ({ ...p, [i]: j }))}
                      className={`min-h-11 rounded-xl border px-4 text-sm font-medium transition-colors disabled:cursor-default ${tone}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <p className={`mt-3 text-sm leading-relaxed ${correct ? 'text-[#15803d]' : 'text-[#b91c1c]'}`} aria-live="polite">
                  <strong className="font-semibold">{correct ? t('Correct.') : t('Not quite, try again.')} </strong>
                  {correct && <span className="text-muted">{qq.why}</span>}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** Numbered sections that open one at a time. */
function Accordion({ sections }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="grid gap-3">
      {sections.map((s, i) => {
        const isOpen = open === i;
        return (
          <section key={s.title} className="glass overflow-hidden">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex min-h-16 w-full items-center gap-4 px-5 py-4 text-start md:px-6"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#0b1f4d] text-sm font-bold text-[#fbbf24]">{i + 1}</span>
                <span className="flex-1 text-lg font-semibold">{s.title}</span>
                <ChevronDown className={`size-5 shrink-0 text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            </h3>
            {isOpen && (
              <div className="max-w-3xl px-5 pb-6 md:px-6 md:ps-20">
                {s.blocks.map((block, k) => <Block key={k} block={block} />)}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

/** Risk management and candlestick patterns: a quick check, then numbered sections. */
export function SectionedLesson({ lesson, Icon }) {
  return (
    <article>
      <LessonHeader Icon={Icon} title={lesson.title} subtitle={lesson.subtitle} />
      {lesson.quiz && <div className="mb-5"><Quiz questions={lesson.quiz} /></div>}
      <Accordion sections={lesson.sections} />
      <Sources ids={lesson.sources} />
    </article>
  );
}

/* ---------- Divergences ---------- */

function DivergenceChart({ card, large = false }) {
  const { t } = useI18n();
  const xs = [40, 105, 170, 235, 300];
  const top = (v) => 90 - v * 62;
  const bottom = (v) => 188 - v * 62;
  const pts = (vals, y) => vals.map((v, i) => `${xs[i]},${y(v)}`).join(' ');
  const dash = card.bias === 'bullish' ? '#22c55e' : '#ef4444';
  return (
    <svg viewBox="0 0 340 200" role="img" aria-label={`${card.title}. ${card.rule}`} className={`w-full rounded-2xl bg-[#0b1530] ${large ? '' : 'aspect-[17/10]'}`}>
      <text x="40" y="20" fontSize="11" fill="#cbd5e1">{t('Price')}</text>
      <polyline points={pts(card.price, top)} fill="none" stroke="#f8fafc" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <line x1={xs[1]} y1={top(card.price[1])} x2={xs[3]} y2={top(card.price[3])} stroke={dash} strokeWidth="2.5" strokeDasharray="4 5" />
      <line x1="20" x2="320" y1="104" y2="104" stroke="#334155" />
      <text x="40" y="120" fontSize="11" fill="#cbd5e1">{t('Indicator')}</text>
      <polyline points={pts(card.indicator, bottom)} fill="none" stroke="#a78bfa" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <line x1={xs[1]} y1={bottom(card.indicator[1])} x2={xs[3]} y2={bottom(card.indicator[3])} stroke={dash} strokeWidth="2.5" strokeDasharray="4 5" />
    </svg>
  );
}

function ChartDialog({ card, onClose }) {
  const ref = useRef(null);
  const { t } = useI18n();
  useEffect(() => ref.current.showModal(), []);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="chart-title"
      className="m-auto w-[min(56rem,calc(100vw-1.5rem))] rounded-3xl border border-line p-5 text-ink shadow-2xl backdrop:bg-[#06122e]/70 backdrop:backdrop-blur-sm md:p-6"
      style={{ background: 'var(--bg-2)' }}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="chart-title" className="text-xl font-semibold">{card.title}</h2>
        <button type="button" onClick={onClose} aria-label={t('Close')} className="grid size-11 shrink-0 place-items-center rounded-full border border-line hover:border-blue/60">
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
      <div dir="ltr"><DivergenceChart card={card} large /></div>
      <p className="mt-4 font-semibold text-blue">{card.rule}</p>
      <p className="mt-1 leading-relaxed text-muted">{card.text}</p>
    </dialog>
  );
}

export function DivergenceLesson({ lesson, Icon }) {
  const { t } = useI18n();
  const [big, setBig] = useState(null);
  const label = { strong: 'strong', medium: 'medium', weak: 'weak', hidden: 'hidden' };
  return (
    <article>
      <LessonHeader Icon={Icon} title={lesson.title} subtitle={lesson.subtitle} />
      <p className="mb-6 max-w-3xl leading-relaxed text-muted">{lesson.intro}</p>
      <div className="grid gap-5 md:grid-cols-2">
        {lesson.cards.map((card, i) => {
          const bull = card.bias === 'bullish';
          return (
            <article key={card.title} className="glass flex flex-col p-5">
              <button type="button" onClick={() => setBig(i)} className="block" dir="ltr" aria-label={t('Enlarge: {name}', { name: card.title })}>
                <DivergenceChart card={card} />
              </button>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${bull ? 'bg-[#16a34a]/12 text-[#15803d]' : 'bg-[#dc2626]/10 text-[#b91c1c]'}`}>
                  {t(bull ? 'Bullish' : 'Bearish')} · {t(label[card.strength])}
                </span>
                <button type="button" onClick={() => setBig(i)} className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-blue hover:underline">
                  <Maximize2 className="size-3.5" aria-hidden="true" />
                  {t('Tap to enlarge')}
                </button>
              </div>
              <h3 className="mt-3 text-lg font-semibold">{card.title}</h3>
              <p className="mt-1 text-sm font-semibold text-blue">{card.rule}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{card.text}</p>
            </article>
          );
        })}
      </div>
      <div className="mt-6"><Accordion sections={lesson.sections} /></div>
      <Sources ids={lesson.sources} />
      {big !== null && <ChartDialog card={lesson.cards[big]} onClose={() => setBig(null)} />}
    </article>
  );
}

/* ---------- Glossary ---------- */

export function GlossaryView({ Icon }) {
  const { t, lang } = useI18n();
  const [query, setQuery] = useState('');
  const [letter, setLetter] = useState('');
  const entries = useMemo(() => glossary.map((e) => ({ ...e, meaningText: t(e.meaning) })), [t]);
  const letters = useMemo(() => [...new Set(glossary.map((e) => e.term[0].toUpperCase()))], []);
  const q = query.trim().toLowerCase();
  const shown = entries.filter((e) =>
    (!letter || e.term[0].toUpperCase() === letter) &&
    (!q || `${e.term} ${e.ar} ${e.ur} ${e.meaningText}`.toLowerCase().includes(q)));
  // In English we show both translations; in Urdu or Arabic, the term in that language.
  const others = lang === 'en' ? ['ar', 'ur'] : [lang];

  return (
    <div>
      <LessonHeader Icon={Icon} title={t('Trading glossary')} subtitle={t('{n} terms in English, Urdu and Arabic.', { n: glossary.length })} />
      <label className="relative block max-w-xl">
        <span className="sr-only">{t('Search the glossary')}</span>
        <Search className="pointer-events-none absolute inset-y-0 start-4 my-auto size-4 text-faint" aria-hidden="true" />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('Find a term…')} className="field !ps-11" />
      </label>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t('Filter by letter')} dir="ltr">
        {['', ...letters].map((l) => (
          <button
            key={l || 'all'}
            type="button"
            aria-pressed={letter === l}
            onClick={() => setLetter(l)}
            className={`grid min-h-10 min-w-10 place-items-center rounded-full border px-3 text-sm font-semibold transition-colors ${letter === l ? 'border-[#0b1f4d] bg-[#0b1f4d] text-white' : 'border-line hover:border-blue/60'}`}
          >
            {l || t('All')}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="mt-6 text-sm text-muted">{t('No matching words.')}</p>
      ) : (
        <dl className="glass mt-5 divide-y divide-[var(--line)] overflow-hidden">
          {shown.map((e) => (
            <div key={e.term} className="px-5 py-4 md:px-6">
              <dt className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-lg font-semibold" dir="ltr">{e.term}</span>
                {others.map((k) => (
                  <span key={k} lang={k} dir="rtl" className="text-muted">{e[k]}</span>
                ))}
              </dt>
              <dd className="mt-1 leading-relaxed text-muted">{e.meaningText}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

/* ---------- Courses ---------- */

const courseIcons = {
  'what-is-forex': Globe, 'currency-pairs': ArrowLeftRight, 'pips-and-lots': Ruler, 'leverage-margin': Scale,
  'trading-costs': Receipt, 'order-types': ListChecks, 'choosing-a-broker': ShieldCheck, 'reading-charts': ChartCandlestick,
  'support-resistance': Layers, 'moving-averages': Waves, rsi: Gauge, macd: ChartColumn, 'bollinger-bands': ChartArea,
  fibonacci: Spline, 'economic-news': Newspaper, 'trading-gold': Coins, 'fundamental-analysis': Landmark,
  'trading-plan': Brain, 'journal-and-results': NotebookPen, 'correlation-risk': GitCompareArrows,
};

/** Finished lessons are kept in this browser, per signed-in member. */
function useProgress() {
  const { data } = useClient();
  const key = `tradestep-courses:${data?.client?.email ?? 'guest'}`;
  const [done, setDone] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? {}; } catch { return {}; }
  });
  const markDone = (id) => setDone((d) => {
    if (d[id]) return d;
    const next = { ...d, [id]: new Date().toISOString() };
    localStorage.setItem(key, JSON.stringify(next));
    return next;
  });
  return { done, markDone, name: data?.client?.name ?? '' };
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function openCertificate({ name, level, count, date, t, dir }) {
  const w = window.open('', '_blank');
  if (!w) return;
  w.document.write(`<!DOCTYPE html><html dir="${dir}"><head><meta charset="utf-8"><title>${esc(t('Certificate of completion'))}</title>
<style>body{margin:0;font-family:system-ui,sans-serif;background:#f1f5f9;display:grid;place-items:center;min-height:100vh}
.c{background:#fff;width:min(900px,94vw);aspect-ratio:1.414;box-sizing:border-box;padding:6%;border:12px solid #0b1f4d;outline:2px solid #fbbf24;outline-offset:-22px;text-align:center;display:flex;flex-direction:column;justify-content:center;gap:14px;color:#0b1f4d}
h1{font-size:2.4em;margin:0}.n{font-size:2em;font-weight:700;border-bottom:2px solid #fbbf24;display:inline-block;padding:0 24px 6px;margin:8px auto}
.s{color:#475569;font-size:1.05em;line-height:1.5}.f{font-size:.75em;color:#64748b;margin-top:18px}button{margin:20px;padding:10px 22px;border-radius:999px;border:0;background:#0b1f4d;color:#fff;font-size:1em;cursor:pointer}
@media print{body{background:#fff}button{display:none}.c{width:100%}}</style></head><body><div>
<div class="c"><div style="letter-spacing:.2em;font-size:.8em;font-weight:700">TRADESTEP · LEARN2TRADE</div><h1>${esc(t('Certificate of completion'))}</h1>
<div class="s">${esc(t('This is to confirm that'))}</div><div class="n">${esc(name || t('Learner'))}</div>
<div class="s">${esc(t('completed the {level} level ({n} lessons and quizzes) on {date}.', { level: t(level), n: count, date }))}</div>
<div class="f">${esc(t('A record of self-paced learning for personal use. It is not a professional qualification or a licence to give advice.'))}</div></div>
<div style="text-align:center"><button onclick="print()">${esc(t('Print or save as PDF'))}</button></div></div></body></html>`);
  w.document.close();
}

export function CoursesView({ Icon }) {
  const { t, lang, locale } = useI18n();
  const { done, name } = useProgress();
  let n = 0;
  return (
    <div>
      <LessonHeader Icon={Icon} title={t('Courses')} subtitle={t('{n} short lessons in three levels. Read each one, then answer 3 questions to complete it.', { n: courses.length })} />
      <div className="grid gap-10">
        {coursesByLevel.map((level) => {
          const finished = level.lessons.filter((c) => done[c.id]).length;
          const all = finished === level.lessons.length;
          const lastDate = all ? new Date(Math.max(...level.lessons.map((c) => Date.parse(done[c.id])))).toLocaleDateString(locale, { dateStyle: 'long' }) : '';
          return (
            <section key={level.id} aria-labelledby={`level-${level.id}`}>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3 id={`level-${level.id}`} className="text-2xl font-semibold">{t(level.title)}</h3>
                  <p className="mt-1 text-sm text-muted">{t(level.intro)}</p>
                  <p className="mt-1 text-sm font-medium">{t('{done} / {total} complete', { done: finished, total: level.lessons.length })}</p>
                </div>
                {all ? (
                  <button type="button" onClick={() => openCertificate({ name, level: level.title, count: level.lessons.length, date: lastDate, t, dir: lang === 'en' ? 'ltr' : 'rtl' })} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0b1f4d] px-5 text-sm font-semibold text-white">
                    <Award className="size-4 text-[#fbbf24]" aria-hidden="true" />
                    {t('Get your certificate')}
                  </button>
                ) : (
                  <p className="inline-flex items-center gap-1.5 text-sm text-muted"><GraduationCap className="size-4" aria-hidden="true" />{t('Certificate on completion')}</p>
                )}
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--line)]" role="progressbar" aria-valuemin={0} aria-valuemax={level.lessons.length} aria-valuenow={finished} aria-label={t(level.title)}>
                <div className="h-full rounded-full bg-[#16a34a] transition-all" style={{ width: `${(finished / level.lessons.length) * 100}%` }} />
              </div>
              <ul className="mt-5 grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                {level.lessons.map((c) => {
                  n += 1;
                  const CIcon = courseIcons[c.id];
                  const isDone = Boolean(done[c.id]);
                  return (
                    <li key={c.id}>
                      <Link to={`/learning/courses/${c.id}`} className="glass lift flex h-full flex-col p-5">
                        <div className="flex items-start justify-between gap-3">
                          <span className="grid size-12 place-items-center rounded-2xl bg-blue/10 text-blue"><CIcon className="size-5" aria-hidden="true" /></span>
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${isDone ? 'bg-[#16a34a]/12 text-[#15803d]' : 'bg-blue/10 text-blue'}`}>
                            {isDone ? <span className="inline-flex items-center gap-1"><CircleCheck className="size-3.5" aria-hidden="true" />{t('Done')}</span> : t('Lesson {n}', { n })}
                          </span>
                        </div>
                        <h4 className="mt-4 text-lg font-semibold">{t(c.title)}</h4>
                        <p className="mt-1 text-sm text-muted">{t('Read, then answer 3 questions')}</p>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

export function CourseLesson({ id }) {
  const { t, tr } = useI18n();
  const { done, markDone } = useProgress();
  const raw = findCourse(id);
  const course = useMemo(() => raw && tr(raw), [tr, raw]);
  if (!course) return null;
  const index = courses.findIndex((c) => c.id === id);
  const next = courses[index + 1];
  const CIcon = courseIcons[id];
  return (
    <article>
      <Link to="/learning/courses" className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue hover:underline">
        <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
        {t('All courses')}
      </Link>
      <LessonHeader Icon={CIcon} title={course.title} subtitle={t('Lesson {n} · {level}', { n: index + 1, level: t(raw.level[0].toUpperCase() + raw.level.slice(1)) })} />
      <div className="glass p-6 md:p-10">
        <div className="max-w-3xl">
          {course.blocks.map((block, k) => <Block key={k} block={block} />)}
        </div>
      </div>
      <div className="mt-5">
        <Quiz key={id} questions={course.quiz} title="Check what you learned" onPass={() => markDone(id)} />
      </div>
      {done[id] && (
        <p className="mt-4 flex items-center gap-2 font-semibold text-[#15803d]">
          <CircleCheck className="size-5" aria-hidden="true" />
          {t('Lesson complete.')}
        </p>
      )}
      <Sources ids={raw.sources} />
      {next && (
        <div className="mt-6 flex justify-end">
          <Link to={`/learning/courses/${next.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0b1f4d] px-5 text-sm font-semibold text-white">
            {t('Next: {title}', { title: t(next.title) })}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      )}
    </article>
  );
}
