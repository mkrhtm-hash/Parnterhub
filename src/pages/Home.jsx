import { Link } from 'react-router-dom';
import { CalendarDays, TriangleAlert } from 'lucide-react';
import LandingHero from '../components/landing/LandingHero';
import Button from '../components/ui/Button';
import { isBlank, PlaceholderText, Reveal } from '../components/ui/Primitives';
import { usePageMeta } from '../hooks/usePageMeta';
import { useCompliance } from '../context/SiteDataContext';
import { useI18n } from '../i18n/I18nContext';

/** The landing page: the showcase panel and sign-up card, then a closing call to action. */
export default function Home() {
  usePageMeta();
  const compliance = useCompliance();
  const { t } = useI18n();
  return (
    <>
      <div className="border-b border-line bg-red/8">
          <p className="shell flex gap-2 py-2.5 text-xs leading-relaxed">
            <TriangleAlert className="mt-px size-4 shrink-0 text-red" aria-hidden="true" />
            <span>
              {compliance.riskWarning}{' '}
              {!isBlank(compliance.retailLossPercent) && (
                <>
                  <PlaceholderText text={`${compliance.retailLossPercent}%`} /> {compliance.retailLossSentence}{' '}
                </>
              )}
              <Link to="/risk-disclosure" className="font-medium whitespace-nowrap underline underline-offset-2">{t('Full risk disclosure')}</Link>
            </span>
          </p>
      </div>


      <LandingHero />

      <section className="shell pt-4 md:pt-8">
        <Reveal className="glass relative overflow-hidden p-8 text-center md:p-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(36rem_18rem_at_50%_110%,var(--glow-1),transparent_70%)]" aria-hidden="true" />
          <h2 className="text-3xl leading-tight font-semibold md:text-5xl">{t('Start with a conversation.')}</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">{t('Tell us what you trade and what has gone wrong before. You will get a straight answer, with no obligation to open an account.')}</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/book">
              <CalendarDays className="size-4" aria-hidden="true" />
              {t('Book a Free Consultation')}
            </Button>
            <Button href="#register" variant="ghost" target={undefined} rel={undefined}>{t('Register free')}</Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
