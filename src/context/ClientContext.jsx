import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * Who is signed in. The landing page and the sign-up page are open to everyone; every other tab
 * (Learn2Trade, How2Sell, Partners/IB, About, Services and the rest) opens once a visitor has registered.
 * The session itself is an HttpOnly cookie set by /api/account, so this only mirrors what the server says.
 */
const ClientContext = createContext(null);

export async function accountCall(method, body) {
  const res = await fetch('/api/account', {
    method,
    cache: 'no-store',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.message || 'We could not do that just now. Please try again.'), { status: res.status, field: data.field });
  return data;
}

export function ClientProvider({ children }) {
  // status: loading | signedIn | signedOut | error
  const [state, setState] = useState({ status: 'loading', data: null });

  const refresh = useCallback(async () => {
    try {
      setState({ status: 'signedIn', data: await accountCall('GET') });
    } catch (err) {
      setState({ status: err.status === 401 ? 'signedOut' : 'error', data: null });
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const signedIn = useCallback((data) => setState({ status: 'signedIn', data }), []);
  const signOut = useCallback(async () => {
    await accountCall('DELETE').catch(() => {});
    setState({ status: 'signedOut', data: null });
  }, []);

  const value = useMemo(() => ({ ...state, refresh, signedIn, signOut }), [state, refresh, signedIn, signOut]);
  return <ClientContext.Provider value={value}>{children}</ClientContext.Provider>;
}

export const useClient = () => useContext(ClientContext);
