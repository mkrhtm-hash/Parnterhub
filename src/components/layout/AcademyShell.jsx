import { Navigate, NavLink, Outlet, useLocation } from 'react-router-dom';
import { LoaderCircle, LogOut } from 'lucide-react';
import { useClient } from '../../context/ClientContext';
import { useT } from '../../i18n/I18nContext';
import { academyGroups } from './nav';
import { LearningNav, StartTrading } from '../learning/LearningNav';

function Sidebar() {
  const t = useT();
  const { data, signOut } = useClient();
  // On Learn2Trade pages the sidebar becomes the learning menu, with the Start trading card under it.
  const learning = useLocation().pathname.startsWith('/learning');
  return (
    <aside className="hidden xl:block">
      <nav aria-label={t('Academy')} className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-3xl border border-line bg-[var(--glass)] p-3">
        {data?.client?.name && (
          <p className="mb-2 truncate rounded-2xl bg-blue/8 px-3 py-2.5 text-sm font-semibold">
            {t('Hello, {name}', { name: data.client.name.split(' ')[0] })}
          </p>
        )}
        {learning && (
          <div className="mt-3 grid gap-4">
            <StartTrading compact />
            <LearningNav />
          </div>
        )}
        {!learning && academyGroups.map((group) => (
          <div key={group.title} className="mt-3 first:mt-1">
            <p className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-faint">{t(group.title)}</p>
            <ul className="grid gap-0.5">
              {group.links.map(({ to, label, Icon }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === '/dashboard'}
                    className={({ isActive }) =>
                      `flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-sm font-medium transition-colors ${isActive ? 'bg-[var(--navy)] text-[var(--white)]' : 'text-muted hover:bg-blue/8 hover:text-ink'}`
                    }
                  >
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    {t(label)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <button type="button" onClick={signOut} className="mt-3 flex min-h-10 w-full items-center gap-2.5 rounded-xl border-t border-line px-3 pt-2 text-sm font-medium text-muted hover:text-ink">
          <LogOut className="size-4" aria-hidden="true" />
          {t('Sign out')}
        </button>
      </nav>
    </aside>
  );
}

/** The signed-in area: the academy sidebar beside the page. */
export function AcademyFrame({ children }) {
  return (
    <div className="shell xl:grid xl:grid-cols-[15rem_minmax(0,1fr)] xl:gap-8 xl:pt-6">
      <Sidebar />
      <div className="academy-main min-w-0">{children}</div>
    </div>
  );
}

/**
 * Wraps every tab that opens after registration. Visitors who are not signed in go to the sign-up page,
 * which brings them back to the tab they wanted once their account is made.
 */
export default function RequireClient() {
  const { status } = useClient();
  const { pathname, search } = useLocation();
  const t = useT();
  if (status === 'loading') {
    return (
      <p role="status" className="flex min-h-[50vh] items-center justify-center gap-2 text-sm text-muted">
        <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
        {t('Loading')}
      </p>
    );
  }
  // During the page transition this element briefly sees the new address; never redirect from the sign-up page itself.
  if (status !== 'signedIn' && pathname === '/account') return null;
  if (status !== 'signedIn') return <Navigate to={`/account?next=${encodeURIComponent(pathname + search)}`} replace />;
  return (
    <AcademyFrame>
      <Outlet />
    </AcademyFrame>
  );
}
