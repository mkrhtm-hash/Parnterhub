import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useT } from '../../i18n/I18nContext';
import { BookOpen, CalendarDays, CircleHelp, CircleUserRound, Ellipsis, GraduationCap, Handshake, House, LayoutDashboard, Layers, ListChecks, LogIn, LogOut, Megaphone, Network, UserPlus, UserRound, X } from 'lucide-react';
import { useClient } from '../../context/ClientContext';

const primary = [
  { to: '/', label: 'Home', Icon: House, end: true },
  { to: '/learning', label: 'Learn2Trade', Icon: GraduationCap },
  { to: '/how2sell', label: 'How2Sell', Icon: Megaphone },
  { to: '/partners', label: 'Partners/IB', Icon: Handshake },
];

const more = [
  { to: '/about', label: 'About', Icon: UserRound },
  { to: '/services', label: 'Services', Icon: Layers },
  { to: '/how-it-works', label: 'How It Works', Icon: ListChecks },
  { to: '/partner-with-us', label: 'Become an IB', Icon: Network },
  { to: '/book', label: 'Book a call', Icon: CalendarDays },
  { to: '/risk-disclosure', label: 'Risk Disclosure', Icon: BookOpen },
  { to: '/#faq', label: 'FAQ', Icon: CircleHelp },
];

const memberLinks = [
  { to: '/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/account', label: 'My Journey', Icon: CircleUserRound },
];
const visitorLinks = [
  { to: '/#register', label: 'Register free', Icon: UserPlus },
  { to: '/account?mode=signin', label: 'Sign in', Icon: LogIn },
];

const tabClass = (active) =>
  `flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${active ? 'text-blue' : 'text-muted'}`;

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const t = useT();
  const { status, signOut } = useClient();
  const member = status === 'signedIn';
  const links = [...(member ? memberLinks : visitorLinks), ...more];

  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label={t('Close menu')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-[#33001a]/50 xl:hidden"
            />
            <motion.nav
              aria-label={t('More pages')}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="fixed inset-x-3 z-50 rounded-3xl border border-line p-3 shadow-2xl xl:hidden"
              style={{ background: 'var(--glass-solid)', bottom: 'calc(4.5rem + env(safe-area-inset-bottom))' }}
            >
              <ul className="grid grid-cols-2 gap-1">
                {links.map(({ to, label, Icon }) => (
                  <li key={to}>
                    <NavLink to={to} className="flex min-h-12 items-center gap-2.5 rounded-2xl px-3 text-sm font-medium hover:bg-blue/10">
                      <Icon className="size-4 text-blue" aria-hidden="true" />
                      {t(label)}
                    </NavLink>
                  </li>
                ))}
                {member && (
                  <li>
                    <button type="button" onClick={signOut} className="flex min-h-12 w-full items-center gap-2.5 rounded-2xl px-3 text-start text-sm font-medium hover:bg-blue/10">
                      <LogOut className="size-4 text-blue" aria-hidden="true" />
                      {t('Sign out')}
                    </button>
                  </li>
                )}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      <nav
        aria-label={t('Primary mobile')}
        className="fixed inset-x-0 bottom-0 z-50 flex border-t border-line backdrop-blur-xl xl:hidden"
        style={{ background: 'var(--glass-solid)', paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {primary.map(({ to, label, Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => tabClass(isActive && !open)}>
            <Icon className="size-5" aria-hidden="true" />
            {t(label)}
          </NavLink>
        ))}
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={tabClass(open)}>
          {open ? <X className="size-5" aria-hidden="true" /> : <Ellipsis className="size-5" aria-hidden="true" />}
          {t('More')}
        </button>
      </nav>
    </>
  );
}
