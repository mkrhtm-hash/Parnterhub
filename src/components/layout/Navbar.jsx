import { NavLink } from 'react-router-dom';
import { CalendarDays, LayoutDashboard, Lock, LogIn, UserPlus } from 'lucide-react';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import LanguageSwitch from './LanguageSwitch';
import { useT } from '../../i18n/I18nContext';
import { useClient } from '../../context/ClientContext';
import { mainLinks } from './nav';

export { mainLinks };

export default function Navbar() {
  const t = useT();
  const { status } = useClient();
  const member = status === 'signedIn';
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-[var(--glass-solid)] backdrop-blur-xl">
      <div className="shell flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <Logo />
        <nav aria-label={t('Main')} className="hidden items-center gap-0.5 xl:flex">
          {mainLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${isActive ? 'bg-blue/12 text-blue' : 'text-muted hover:text-ink'}`
              }
            >
              {t(label)}
              {!member && <Lock className="size-3 opacity-60" aria-label={t('Opens after registration')} />}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitch />
          {member ? (
            <>
              <NavLink
                to="/dashboard"
                aria-label={t('Dashboard')}
                title={t('Dashboard')}
                className={({ isActive }) => `hidden size-10 place-items-center rounded-full border border-line transition-colors lg:grid ${isActive ? 'bg-blue/12 text-blue' : 'text-muted hover:text-ink'}`}
              >
                <LayoutDashboard className="size-5" aria-hidden="true" />
              </NavLink>
              <div className="hidden lg:block">
                <Button to="/book" className="!min-h-10 !px-4 !py-2">
                  <CalendarDays className="size-4" aria-hidden="true" />
                  {t('Book a call')}
                </Button>
              </div>
            </>
          ) : (
            <>
              <NavLink to="/account?mode=signin" className="hidden min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold whitespace-nowrap text-ink hover:bg-blue/8 lg:inline-flex">
                <LogIn className="size-4" aria-hidden="true" />
                {t('Sign in')}
              </NavLink>
              <div className="hidden lg:block">
                <Button to="/#register" className="!min-h-10 !px-4 !py-2 whitespace-nowrap">
                  <UserPlus className="size-4" aria-hidden="true" />
                  {t('Register free')}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
