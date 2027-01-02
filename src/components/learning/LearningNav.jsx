import { NavLink } from 'react-router-dom';
import {
  Activity, BookA, BookOpen, Calculator, CalendarDays, ChartCandlestick, ChartLine, Compass, ExternalLink,
  GraduationCap, LayoutDashboard, MessageCircle, MessageSquareText, PlayCircle, Presentation, ShieldCheck, UserRound,
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { useT } from '../../i18n/I18nContext';

// The left sidebar. Items with a slug open inside this page; items with `to` go to another page.
export const learningGroups = [
  {
    label: 'Learn',
    items: [
      { slug: 'start-here', label: 'Start here', Icon: Compass },
      { slug: 'courses', label: 'Courses', Icon: GraduationCap },
      { slug: 'videos', label: 'Videos', kind: 'video', Icon: PlayCircle },
      { slug: 'ebooks', label: 'eBook', kind: 'ebook', Icon: BookOpen },
      { slug: 'webinars', label: 'Webinar', kind: 'webinar', Icon: Presentation },
      { slug: 'risk-management', label: 'Risk management', lesson: true, Icon: ShieldCheck },
      { slug: 'candlestick-patterns', label: 'Candlestick patterns', lesson: true, Icon: ChartCandlestick },
      { slug: 'divergences', label: 'Divergences', lesson: true, Icon: Activity },
      { slug: 'glossary', label: 'Glossary', Icon: BookA },
    ],
  },
  {
    label: 'Markets',
    items: [
      { slug: 'live-charts', label: 'Live charts', Icon: ChartLine },
      { slug: 'economic-calendar', label: 'Economic calendar', Icon: CalendarDays },
    ],
  },
  {
    label: 'Tools',
    items: [
      { slug: 'calculators', label: 'Calculators', Icon: Calculator },
      { slug: 'market-expert', label: 'Book with Market Expert', Icon: ChartCandlestick },
      { slug: 'your-opinion', label: 'Your Opinion', Icon: MessageSquareText },
    ],
  },
  {
    label: 'My account',
    items: [
      { to: '/dashboard', label: 'My dashboard', Icon: LayoutDashboard },
      { to: '/account', label: 'My details', Icon: UserRound },
      { to: '/book', label: 'Get in touch', Icon: MessageCircle },
    ],
  },
];
function SideLink({ item, onNavigate }) {
  const t = useT();
  const cls = ({ isActive }) =>
    `flex min-h-9 items-center gap-2.5 rounded-xl px-3 py-1 text-sm font-medium transition-colors ${isActive ? 'bg-[var(--navy)] text-[var(--white)]' : 'text-muted hover:bg-blue/8 hover:text-ink'}`;
  const inner = (
    <>
      <item.Icon className="size-4 shrink-0" aria-hidden="true" />
      {t(item.label)}
    </>
  );
  return item.to ? (
    <NavLink to={item.to} className={cls({ isActive: false })} onClick={onNavigate}>{inner}</NavLink>
  ) : (
    <NavLink to={`/learning/${item.slug}`} className={cls} onClick={onNavigate}>{inner}</NavLink>
  );
}

export function LearningNav({ onNavigate }) {
  const t = useT();
  return (
    <nav aria-label={t('Learning sections')} className="grid gap-4">
      {learningGroups.map((group) => (
        <div key={group.label}>
          <p className="mb-1.5 px-3 text-[0.7rem] font-semibold tracking-[0.16em] text-faint uppercase">{t(group.label)}</p>
          <ul className="grid gap-0.5">
            {group.items.map((item) => (
              <li key={item.slug ?? item.to}><SideLink item={item} onNavigate={onNavigate} /></li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/** "Start trading" card: TradeStep's partner link to open an account with the broker we work with. `compact` fits the sidebar. */
export function StartTrading({ compact = false }) {
  const brokers = useSiteData()?.data?.brokers ?? [];
  const t = useT();
  const broker = brokers.find((b) => b.signupUrl);
  if (!broker) return null;
  return (
    <div className={`rounded-3xl bg-[var(--navy)] text-[var(--white)] shadow-xl shadow-[#0b1f4b]/20 ${compact ? 'p-4' : 'p-5'}`}>
      <p className={`font-semibold ${compact ? 'text-base' : 'text-lg'}`}>{t('Start trading')}</p>
      <p className={`mt-1 leading-relaxed text-white/75 ${compact ? 'text-xs' : 'text-sm'}`}>{t('Ready to trade for real? Open your account with {name}, the regulated broker we work with.', { name: broker.name })}</p>
      <a href={broker.signupUrl} target="_blank" rel="sponsored noopener noreferrer" className={`flex items-center justify-center gap-2 rounded-full bg-[var(--white)] px-4 text-sm font-semibold text-[var(--navy)] transition-transform hover:-translate-y-0.5 ${compact ? 'mt-3 min-h-10' : 'mt-4 min-h-11'}`}>
        {t('Start trading')}
        <ExternalLink className="size-4" aria-hidden="true" />
        <span className="sr-only">{t('(opens in a new tab)')}</span>
      </a>
      <p className="mt-2.5 text-[0.7rem] leading-snug text-white/60">{t('Partner link. CFDs are complex and carry a high risk of losing money.')}</p>
    </div>
  );
}
