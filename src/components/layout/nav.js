import { BookOpen, CalendarDays, CircleUserRound, GraduationCap, Handshake, House, Layers, ListChecks, Megaphone, Network, UserRound } from 'lucide-react';

/** The tabs in the top bar. Everything except the landing page opens after registration. */
export const mainLinks = [
  { to: '/about', label: 'About', Icon: UserRound },
  { to: '/partners', label: 'Partners/IB', Icon: Handshake },
  { to: '/learning', label: 'Learn2Trade', Icon: GraduationCap },
  { to: '/how2sell', label: 'How2Sell', Icon: Megaphone },
  { to: '/services', label: 'Services', Icon: Layers },
  { to: '/how-it-works', label: 'How It Works', Icon: ListChecks },
];

/** The academy sidebar shown to signed-in clients. */
export const academyGroups = [
  {
    title: 'Learn',
    links: [
      { to: '/dashboard', label: 'Dashboard', Icon: House },
      { to: '/learning', label: 'Learn2Trade', Icon: GraduationCap },
      { to: '/how2sell', label: 'How2Sell', Icon: Megaphone },
    ],
  },
  {
    title: 'TradeStep',
    links: [
      { to: '/services', label: 'Services', Icon: Layers },
      { to: '/how-it-works', label: 'How It Works', Icon: ListChecks },
      { to: '/partners', label: 'Broker partners', Icon: Handshake },
      { to: '/partner-with-us', label: 'Become an IB', Icon: Network },
      { to: '/about', label: 'About', Icon: UserRound },
    ],
  },
  {
    title: 'My account',
    links: [
      { to: '/account', label: 'My Journey', Icon: CircleUserRound },
      { to: '/book', label: 'Book a call', Icon: CalendarDays },
      { to: '/risk-disclosure', label: 'Risk Disclosure', Icon: BookOpen },
    ],
  },
];

/** Paths that need a signed-in client. Used to show a lock next to the tab for visitors. */
export const lockedPaths = ['/about', '/partners', '/partner-with-us', '/learning', '/how2sell', '/services', '/how-it-works', '/book', '/dashboard'];
export const isLocked = (to) => lockedPaths.some((p) => to === p || to.startsWith(`${p}/`));
