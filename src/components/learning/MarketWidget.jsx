import { useEffect, useRef, useState } from 'react';
import { ExternalLink, MousePointerClick } from 'lucide-react';
import { useCookies } from '../../context/CookieContext';
import { useI18n } from '../../i18n/I18nContext';

/*
 * Free TradingView widgets (live chart and economic calendar), embedded as TradingView's terms describe,
 * with their credit link. They load from tradingview.com and may set TradingView's own cookies, so they
 * only load after the visitor accepts cookies or clicks to show them.
 */
const WIDGETS = {
  chart: {
    script: 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js',
    height: 560,
    config: (locale) => ({
      autosize: true,
      symbol: 'OANDA:XAUUSD',
      interval: '60',
      timezone: 'Etc/UTC',
      theme: 'light',
      style: '1',
      locale,
      allow_symbol_change: true,
      calendar: false,
      support_host: 'https://www.tradingview.com',
    }),
  },
  calendar: {
    script: 'https://s3.tradingview.com/external-embedding/embed-widget-events.js',
    height: 620,
    config: (locale) => ({
      colorTheme: 'light',
      isTransparent: false,
      width: '100%',
      height: '100%',
      locale,
      importanceFilter: '0,1',
      countryFilter: 'us,eu,gb,jp,cn,au,ca,ch',
    }),
  },
};

export default function MarketWidget({ kind }) {
  const { choice } = useCookies();
  const { t, lang } = useI18n();
  const [clicked, setClicked] = useState(false);
  const show = choice === 'accepted' || clicked;
  const ref = useRef(null);
  const widget = WIDGETS[kind];

  useEffect(() => {
    if (!show || !ref.current) return undefined;
    const host = ref.current;
    host.innerHTML = '<div class="tradingview-widget-container__widget" style="height:100%;width:100%"></div>';
    const script = document.createElement('script');
    script.src = widget.script;
    script.async = true;
    script.type = 'text/javascript';
    // TradingView has Arabic but not Urdu, so Urdu visitors see the widget in English.
    script.innerHTML = JSON.stringify(widget.config(lang === 'ar' ? 'ar_AE' : 'en'));
    host.appendChild(script);
    return () => {
      host.innerHTML = '';
    };
  }, [show, widget, lang]);

  return (
    <div className="glass overflow-hidden p-2 md:p-3">
      {show ? (
        // TradingView's script sets its container to 100% of the parent, so the parent carries the height.
        <div className="w-full overflow-hidden rounded-2xl" style={{ height: widget.height }} dir="ltr">
          <div ref={ref} className="tradingview-widget-container size-full" />
        </div>
      ) : (
        <div className="grid place-items-center rounded-2xl border border-dashed border-line p-8 text-center" style={{ minHeight: 320 }}>
          <div className="max-w-md">
            <MousePointerClick className="mx-auto size-8 text-blue" aria-hidden="true" />
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {t('This loads a free widget from TradingView, which may set its own cookies.')}
            </p>
            <button type="button" onClick={() => setClicked(true)} className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--navy)] px-6 text-sm font-semibold text-[var(--white)]">
              {t(kind === 'chart' ? 'Show the live chart' : 'Show the economic calendar')}
            </button>
          </div>
        </div>
      )}
      <p className="px-2 pt-2 text-xs text-faint">
        <a href="https://www.tradingview.com/" target="_blank" rel="noopener nofollow noreferrer" className="inline-flex items-center gap-1 hover:text-ink">
          {t('Charts and calendar by TradingView')} <ExternalLink className="size-3" aria-hidden="true" />
          <span className="sr-only">{t('(opens in a new tab)')}</span>
        </a>
      </p>
    </div>
  );
}
