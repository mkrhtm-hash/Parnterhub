import { createContext, useContext, useEffect } from 'react';

// The site has one look: Burgundy and Warm Ivory, light only. Kept as a provider so older code can still ask for the theme.
const ThemeContext = createContext({ theme: 'light', toggle: () => {} });

export function ThemeProvider({ children }) {
  useEffect(() => {
    try {
      localStorage.removeItem('partnerhub-theme');
    } catch {
      /* Private browsing can block storage. */
    }
  }, []);
  return <ThemeContext.Provider value={{ theme: 'light', toggle: () => {} }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
