import { Coins, ExternalLink, Gauge, Layers } from 'lucide-react';
import { useT } from '../../i18n/I18nContext';

// Neomarkets partner programme, as published on neomarketspartners.com (rebate tiers, FAQ)
// and neomarkets.com (spread table). Checked 1 Jan 2027. Update these figures if Neomarkets changes them.
const TIERS = [
  ['Silver', '25%'],
  ['Gold', '45%'],
  ['Platinum', '60%'],
  ['Diamond', '70%'],
];

export default function PartnerOffers({ broker }) {
  const t = useT();
  return (
    <section aria-labelledby="partner-offers" className="mb-6 overflow-hidden rounded-[2rem] bg-[var(--navy)] p-6 text-[var(--white)] shadow-xl shadow-[#0b1f4b]/20 md:p-8">
      <p className="text-xs font-semibold tracking-[0.18em] text-white/70 uppercase">{t('Partner offers')}</p>
      <h2 id="partner-offers" className="mt-2 text-2xl font-semibold text-balance md:text-3xl">
        {t('What {name} offers its partners and their clients', { name: broker.name })}
      </h2>

      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        <li className="rounded-2xl border border-white/15 bg-white/8 p-5">
          <Coins className="size-6 text-white/80" aria-hidden="true" />
          <p className="mt-3 text-lg font-semibold">{t('Rebates up to 70%')}</p>
          <p className="mt-1 text-sm leading-relaxed text-white/75">{t('Of spread and commission, by partner tier. Paid daily.')}</p>
          <ul className="mt-3 grid grid-cols-2 gap-1.5 text-xs">
            {TIERS.map(([tier, pct]) => (
              <li key={tier} className="flex justify-between rounded-full bg-white/10 px-3 py-1">
                <span>{t(tier)}</span>
                <span dir="ltr" className="font-semibold">{pct}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs leading-snug text-white/60">{t('Your tier depends on monthly turnover, new clients or client deposits.')}</p>
        </li>
        <li className="rounded-2xl border border-white/15 bg-white/8 p-5">
          <Gauge className="size-6 text-white/80" aria-hidden="true" />
          <p className="mt-3 text-lg font-semibold">{t('Floating leverage up to {ratio}', { ratio: '1:5000' })}</p>
          <p className="mt-1 text-sm leading-relaxed text-white/75">{t('Depends on the instrument and the size of the position.')}</p>
          <p className="mt-2 text-xs leading-snug text-white/60">{t('Higher leverage makes losses bigger as well as gains.')}</p>
        </li>
        <li className="rounded-2xl border border-white/15 bg-white/8 p-5">
          <Layers className="size-6 text-white/80" aria-hidden="true" />
          <p className="mt-3 text-lg font-semibold">{t('Gold (XAUUSD) spreads from 27 cents')}</p>
          <p className="mt-1 text-sm leading-relaxed text-white/75">{t('Indicative, based on MT5 account spreads.')}</p>
        </li>
      </ul>

      <p className="mt-5 text-xs leading-relaxed text-white/60">
        {t('As published by {name}, checked 1 January 2027. Terms can change, so check the current terms with {name}.', { name: broker.name })}{' '}
        <a href="https://www.neomarketspartners.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-white underline-offset-2 hover:underline">
          neomarketspartners.com <ExternalLink className="size-3" aria-hidden="true" />
          <span className="sr-only">{t('(opens in a new tab)')}</span>
        </a>
      </p>
    </section>
  );
}
