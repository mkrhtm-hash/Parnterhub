import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, LayoutDashboard, LoaderCircle, LockKeyhole, Route, TriangleAlert, UserPlus } from 'lucide-react';
import Button from '../ui/Button';
import { accountCall, useClient } from '../../context/ClientContext';
import { useSiteData } from '../../context/SiteDataContext';
import { useT } from '../../i18n/I18nContext';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const steps = ['Your details', 'Password', 'Start'];

function Problem({ id, text }) {
  const t = useT();
  if (!text) return null;
  return (
    <p id={id} className="mt-1.5 flex gap-1.5 text-sm text-danger">
      <TriangleAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
      {t(text)}
    </p>
  );
}

/** The landing page's sign-up card, in two short steps. A new account goes straight to the dashboard. */
export default function RegisterCard() {
  const t = useT();
  const navigate = useNavigate();
  const { raw } = useSiteData();
  const { status, data, signedIn } = useClient();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', country: '', password: '', consent: false });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: key === 'consent' ? e.target.checked : e.target.value }));
  const field = (key) => ({
    id: `rc-${key}`,
    value: form[key],
    onChange: update(key),
    className: 'field',
    'aria-invalid': errors[key] ? 'true' : undefined,
    'aria-describedby': errors[key] ? `rc-${key}-error` : undefined,
  });

  if (status === 'signedIn') {
    return (
      <div id="register" className="glass scroll-mt-24 p-6 md:p-8">
        <p className="eyebrow text-center">{t('Welcome back')}</p>
        <h2 className="mt-2 text-center text-2xl font-semibold">{t('Hello, {name}', { name: data.client.name.split(' ')[0] })}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{t('Every tab is open for you. Pick up where you left off.')}</p>
        <div className="mt-6 grid gap-3">
          <Button to="/dashboard">
            <LayoutDashboard className="size-4" aria-hidden="true" />
            {t('Go to my dashboard')}
          </Button>
          <Button to="/account" variant="ghost">
            <Route className="size-4" aria-hidden="true" />
            {t('My Journey')}
          </Button>
        </div>
      </div>
    );
  }

  const next = (e) => {
    e.preventDefault();
    const found = {};
    if (form.name.trim().length < 2) found.name = 'Please enter your full name.';
    if (!EMAIL.test(form.email.trim())) found.email = 'Please enter a valid email address.';
    setErrors(found);
    if (!Object.keys(found).length) setStep(1);
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    if (form.password.length < 8) found.password = 'Please use at least 8 characters.';
    if (!form.consent) found.consent = 'Please agree to the Terms and Privacy Policy to continue.';
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      const profile = await accountCall('POST', { action: 'signup', ...form, services: [] });
      setStep(2);
      signedIn(profile);
      navigate('/dashboard');
    } catch (err) {
      const where = err.field === 'name' || err.field === 'email' ? 0 : 1;
      setStep(where);
      setErrors({ [err.field || 'form']: err.message });
      setBusy(false);
    }
  };

  return (
    <div id="register" className="glass scroll-mt-24 p-6 md:p-8">
      <ol className="grid grid-cols-3 gap-2" aria-label={t('Steps')}>
        {steps.map((label, i) => (
          <li key={label} aria-current={i === step ? 'step' : undefined}>
            <span className={`block h-1 rounded-full ${i <= step ? 'bg-[var(--navy)]' : 'bg-[var(--line)]'}`} />
            <span className={`mt-2 block text-xs font-semibold ${i <= step ? 'text-ink' : 'text-faint'}`}>
              {i + 1} · {t(label)}
            </span>
          </li>
        ))}
      </ol>

      <h2 className="mt-6 text-center text-2xl font-semibold md:text-[1.7rem]">{t('Register for free')}</h2>
      <p className="mt-2 text-center text-sm leading-relaxed text-muted">{t('One account opens every tab: Learn2Trade, How2Sell, Partners/IB, About and your journey roadmap.')}</p>

      {step === 0 && (
        <form onSubmit={next} noValidate className="mt-6 grid gap-4">
          <div>
            <label htmlFor="rc-name" className="mb-1.5 block text-sm font-medium">{t('Full name')}</label>
            <input {...field('name')} type="text" autoComplete="name" />
            <Problem id="rc-name-error" text={errors.name} />
          </div>
          <div>
            <label htmlFor="rc-email" className="mb-1.5 block text-sm font-medium">{t('Email')}</label>
            <input {...field('email')} type="email" autoComplete="email" inputMode="email" />
            <Problem id="rc-email-error" text={errors.email} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="rc-phone" className="mb-1.5 block text-sm font-medium">{t('Mobile (optional)')}</label>
              <input {...field('phone')} type="tel" autoComplete="tel" placeholder="+971 50 123 4567" />
            </div>
            <div>
              <label htmlFor="rc-country" className="mb-1.5 block text-sm font-medium">{t('Country')}</label>
              <select {...field('country')}>
                <option value="">{t('Select your country')}</option>
                {(raw?.countries ?? []).filter((c) => c.code !== 'OTHER').map((c) => (
                  <option key={c.code} value={c.name}>{t(c.name)}</option>
                ))}
                <option value="Other">{t('Other')}</option>
              </select>
            </div>
          </div>
          <Button type="submit" className="mt-1 w-full">
            {t('Continue')}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </form>
      )}

      {step >= 1 && (
        <form onSubmit={submit} noValidate className="mt-6 grid gap-4">
          <div>
            <label htmlFor="rc-password" className="mb-1.5 block text-sm font-medium">{t('Choose a password')}</label>
            <input {...field('password')} type="password" autoComplete="new-password" />
            {!errors.password && <p className="mt-1.5 text-xs text-muted">{t('At least 8 characters.')}</p>}
            <Problem id="rc-password-error" text={errors.password} />
          </div>
          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
              <input type="checkbox" checked={form.consent} onChange={update('consent')} className="mt-1 size-4 shrink-0 accent-[var(--navy)]" />
              <span>
                {t('I agree to the')} <Link to="/terms" className="underline underline-offset-2">{t('Terms')}</Link> {t('and the')}{' '}
                <Link to="/privacy" className="underline underline-offset-2">{t('Privacy Policy')}</Link>
                {t(', and to TradeStep contacting me about my account and learning.')}
              </span>
            </label>
            <Problem text={errors.consent} />
          </div>
          {errors.form && <p role="alert" className="text-sm text-danger">{t(errors.form)}</p>}
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setStep(0)} disabled={busy} aria-label={t('Back')} className="!px-4">
              <ArrowLeft className="size-4" aria-hidden="true" />
            </Button>
            <Button type="submit" disabled={busy} className="flex-1">
              {busy ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <UserPlus className="size-4" aria-hidden="true" />}
              {t('Create my free account')}
            </Button>
          </div>
        </form>
      )}

      <p className="mt-5 text-center text-sm text-muted">
        {t('Already registered?')}{' '}
        <Link to="/account?mode=signin" className="font-semibold text-ink underline underline-offset-2">{t('Sign in')}</Link>
      </p>
      <p className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-xs leading-relaxed text-muted">
        <LockKeyhole className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
        {t('Your details are only used for your account. We never ask for trading passwords, card details or ID documents here.')}
      </p>
    </div>
  );
}
