import { Check, ExternalLink, Plus } from 'lucide-react';
import { SampleBadge } from '../ui/Primitives';
import SmileCoin from './SmileCoin';
import { useSiteData } from '../../context/SiteDataContext';
import { useT } from '../../i18n/I18nContext';

export function useInstrumentLabel() {
  const { instruments } = useSiteData().data.options;
  return (id) => instruments.find((i) => i.id === id)?.label ?? id;
}

export const money = (n) => `$${n.toLocaleString('en-US')}`;

export function VerifyLink({ licence, verifyUrl }) {
  const regulator = useSiteData().data.regulators[licence.regulator];
  const t = useT();
  return (
    <a
      href={licence.verifyUrl ?? verifyUrl ?? regulator.registerUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-10 items-center gap-1 text-xs font-medium text-blue underline-offset-2 hover:underline lg:min-h-0"
    >
      {licence.kind === 'registration' ? t('See the registration details') : t("Verify on {code}'s register", { code: regulator.code })}
      <ExternalLink className="size-3" aria-hidden="true" />
      <span className="sr-only">{t('(opens in a new tab)')}</span>
    </a>
  );
}

function Chips({ items }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{item}</li>
      ))}
    </ul>
  );
}

export default function BrokerCard({ broker, selected, onToggleCompare }) {
  const { regulators } = useSiteData().data;
  const instrumentLabel = useInstrumentLabel();
  const t = useT();
  return (
    <article className={`glass lift flex h-full flex-col p-6 ${selected ? '!border-blue' : ''}`}>
      <div className="flex min-h-8 items-center justify-between gap-3">
        {broker.logo ? (
          <h3 className="text-lg font-semibold">
            <span className="sr-only">{broker.name}</span>
            <img src={`${broker.logo}-on-dark.svg`} alt="" className="logo-on-dark h-8 w-auto" />
            <img src={`${broker.logo}-on-light.svg`} alt="" className="logo-on-light h-8 w-auto" />
          </h3>
        ) : (
          <h3 className="text-lg font-semibold">{broker.name}</h3>
        )}
        {broker.isSample && <SampleBadge className="shrink-0" />}
      </div>

      {broker.highlights?.length > 0 && (
        <ul className="mt-4 grid gap-2">
          {broker.highlights.map(({ title, note }) => (
            <li key={title} className="flex items-center gap-3 rounded-2xl border border-[#0b1f4b]/30 bg-gradient-to-r from-[#0b1f4b]/8 to-transparent p-2.5 pe-3 rtl:bg-gradient-to-l">
              <SmileCoin className="size-10 shrink-0" />
              <span>
                <span className="block text-sm font-semibold">{title}</span>
                {note && <span className="block text-xs leading-snug text-muted">{note}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-4 grid gap-3">
        {broker.licences.map((licence) => (
          <li key={licence.regulator} className="rounded-2xl border border-line p-3">
            <p className="text-sm font-medium">
              {regulators[licence.regulator].code}
              <span className="font-normal text-muted"> · {regulators[licence.regulator].jurisdiction}</span>
            </p>
            {licence.entity && <p className="mt-1 text-xs text-ink/85">{t(licence.kind === 'registration' ? 'Registered as' : 'Licensed as')} <span dir="ltr">{licence.entity}</span></p>}
            <p className="mt-0.5 mb-1.5 font-mono text-xs break-all text-faint">{t(licence.kind === 'registration' ? 'Registration no.' : 'Licence no.')} <span dir="ltr">{licence.number}</span></p>
            {licence.address && <p dir="ltr" className="mb-1.5 text-start text-xs leading-relaxed text-faint">{licence.address}</p>}
            <VerifyLink licence={licence} verifyUrl={broker.verifyUrl} />
          </li>
        ))}
      </ul>

      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-xs text-faint">{t('Minimum deposit')}</dt>
          <dd className="mt-0.5 font-medium">{money(broker.minDeposit)}</dd>
        </div>
        <div>
          <dt className="text-xs text-faint">{t('Typical spreads')}</dt>
          <dd className="mt-0.5 font-medium">{broker.spreads}</dd>
        </div>
        {broker.leverage && (
          <div className="col-span-2">
            <dt className="text-xs text-faint">{t('Leverage')}</dt>
            <dd className="mt-0.5 font-medium">{broker.leverage}</dd>
          </div>
        )}
      </dl>

      <div className="mt-5 grid gap-3">
        <div>
          <p className="mb-1.5 text-xs text-faint">{t('Platforms')}</p>
          <Chips items={broker.platforms} />
        </div>
        <div>
          <p className="mb-1.5 text-xs text-faint">{t('Instruments')}</p>
          <Chips items={broker.instruments.map(instrumentLabel)} />
        </div>
      </div>

      {(broker.signupUrl || onToggleCompare) && (
        <div className="mt-auto grid gap-3 pt-6">
          {broker.signupUrl && (
            <div>
              <a
                href={broker.signupUrl}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--navy)] px-5 text-sm font-semibold text-[var(--white)] shadow-lg shadow-[#0b1f4b]/20 transition-transform hover:-translate-y-0.5"
              >
                {t('Open an account with {name}', { name: broker.name })}
                <ExternalLink className="size-4" aria-hidden="true" />
                <span className="sr-only">{t('(opens in a new tab)')}</span>
              </a>
              <p className="mt-2 text-center text-xs leading-snug text-faint">
                {t('Partner link. TradeStep may be paid by {name} if you open an account. It costs you nothing extra.', { name: broker.name })}
              </p>
            </div>
          )}
          {onToggleCompare && (
          <button
            type="button"
            aria-pressed={selected}
            onClick={() => onToggleCompare(broker.id)}
            className={`flex min-h-11 w-full items-center justify-center gap-2 rounded-full border text-sm font-semibold transition-colors ${
              selected ? 'border-blue bg-blue/12 text-blue' : 'border-line hover:border-blue/60'
            }`}
          >
            {selected ? <Check className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
            {t(selected ? 'Added to compare' : 'Add to compare')}
          </button>
          )}
        </div>
      )}
    </article>
  );
}
