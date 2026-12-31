import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Check, KeyRound, LoaderCircle, LogIn, LogOut, Mail, Plus, RotateCcw, TriangleAlert, UserPlus } from 'lucide-react';
import Button from '../components/ui/Button';
import { PageHeader } from '../components/ui/Primitives';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteData } from '../context/SiteDataContext';
import { useI18n } from '../i18n/I18nContext';
import { journeys as serviceList } from '../../shared/journeys';
import Roadmap, { JourneySummary } from '../components/journey/Roadmap';
import { AcademyFrame } from '../components/layout/AcademyShell';
import { accountCall as call, useClient } from '../context/ClientContext';
import { mainLinks } from '../components/layout/nav';

function Field({ id, label, error, hint, children }) {
  const { t } = useI18n();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{t(label)}</label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-muted">{t(hint)}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex gap-1.5 text-sm text-danger">
          <TriangleAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          {t(error)}
        </p>
      )}
    </div>
  );
}

function ServicePicker({ value, onChange, error }) {
  const { t } = useI18n();
  const toggle = (id) => onChange(value.includes(id) ? value.filter((v) => v !== id) : [...value, id]);
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-medium">{t('Services you would like (optional)')}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {serviceList.map((s) => {
          const on = value.includes(s.id);
          return (
            <label
              key={s.id}
              className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border p-3 text-sm transition ${on ? 'border-blue bg-blue/10' : 'border-line bg-[var(--glass)]'}`}
            >
              <input type="checkbox" checked={on} onChange={() => toggle(s.id)} className="size-4 accent-[var(--blue)]" />
              <span className="size-2.5 shrink-0 rounded-full" style={{ background: s.color }} aria-hidden="true" />
              <span className="font-medium">{t(s.title)}</span>
            </label>
          );
        })}
      </div>
      {error && (
        <p className="mt-1.5 flex gap-1.5 text-sm text-danger">
          <TriangleAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          {t(error)}
        </p>
      )}
    </fieldset>
  );
}

function SignUp({ onDone }) {
  const { t } = useI18n();
  const { raw } = useSiteData();
  const [params] = useSearchParams();
  const preset = serviceList.some((s) => s.id === params.get('service')) ? [params.get('service')] : [];
  const [form, setForm] = useState({ name: '', email: '', phone: '', country: '', password: '', services: preset, consent: false });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: key === 'consent' ? e.target.checked : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    if (form.name.trim().length < 2) found.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) found.email = 'Please enter a valid email address.';
    if (form.password.length < 8) found.password = 'Please use at least 8 characters.';
    if (!form.consent) found.consent = 'Please agree to the Privacy Policy to continue.';
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      onDone(await call('POST', { action: 'signup', ...form }));
    } catch (err) {
      setErrors({ [err.field || 'form']: err.message });
      setBusy(false);
    }
  };

  const props = (key) => ({
    id: `su-${key}`,
    value: form[key],
    onChange: update(key),
    className: 'field',
    'aria-invalid': errors[key] ? 'true' : undefined,
    'aria-describedby': errors[key] ? `su-${key}-error` : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="su-name" label="Name" error={errors.name}><input {...props('name')} type="text" autoComplete="name" /></Field>
        <Field id="su-email" label="Email" error={errors.email}><input {...props('email')} type="email" autoComplete="email" inputMode="email" /></Field>
        <Field id="su-phone" label="Phone (optional)"><input {...props('phone')} type="tel" autoComplete="tel" placeholder="+44 7700 900000" /></Field>
        <Field id="su-country" label="Country">
          <select {...props('country')}>
            <option value="">{t('Select your country')}</option>
            {(raw?.countries ?? []).filter((c) => c.code !== 'OTHER').map((c) => (
              <option key={c.code} value={c.name}>{t(c.name)}</option>
            ))}
            <option value="Other">{t('Other')}</option>
          </select>
        </Field>
      </div>
      <Field id="su-password" label="Password" error={errors.password} hint="At least 8 characters.">
        <input {...props('password')} type="password" autoComplete="new-password" />
      </Field>
      <ServicePicker value={form.services} onChange={(services) => setForm((f) => ({ ...f, services }))} error={errors.services} />
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
          <input type="checkbox" checked={form.consent} onChange={update('consent')} className="mt-1 size-4 shrink-0 accent-[var(--blue)]" />
          <span>
            {t('I agree that TradeStep keeps my details and my roadmap to provide the services I chose, as set out in the')}{' '}
            <Link to="/privacy" className="underline underline-offset-2">{t('Privacy Policy')}</Link>.
          </span>
        </label>
        {errors.consent && <p className="mt-1.5 text-sm text-danger">{t(errors.consent)}</p>}
      </div>
      {errors.form && <p role="alert" className="text-sm text-danger">{t(errors.form)}</p>}
      <Button type="submit" disabled={busy} className="w-full sm:w-auto">
        {busy ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <UserPlus className="size-4" aria-hidden="true" />}
        {t('Create my account')}
      </Button>
    </form>
  );
}

function SignIn({ onDone, onForgot }) {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      onDone(await call('POST', { action: 'signin', email, password }));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <Field id="si-email" label="Email"><input id="si-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field" /></Field>
      <div>
        <Field id="si-password" label="Password">
          <input id="si-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="field" />
        </Field>
        <button type="button" onClick={() => onForgot(email)} className="mt-2 text-sm font-medium text-blue underline underline-offset-2">
          {t('Forgot password?')}
        </button>
      </div>
      {error && <p role="alert" className="text-sm text-danger">{t(error)}</p>}
      <Button type="submit" disabled={busy || !email || !password} className="w-full sm:w-auto">
        {busy ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <LogIn className="size-4" aria-hidden="true" />}
        {t('Sign in')}
      </Button>
    </form>
  );
}

/** Asks for a reset link by email. */
function ForgotPassword({ initialEmail, onBack }) {
  const { t, lang } = useI18n();
  const [email, setEmail] = useState(initialEmail);
  const [error, setError] = useState('');
  const [sent, setSent] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Please enter a valid email address.');
    setBusy(true);
    setError('');
    try {
      setSent((await call('POST', { action: 'forgot', email, lang })).message);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-5">
      <div>
        <h2 className="text-lg font-semibold">{t('Forgot your password?')}</h2>
        <p className="mt-1 text-sm text-muted">{t('Enter the email you registered with. We will send you a link to choose a new password.')}</p>
      </div>
      {sent ? (
        <p role="status" className="flex gap-2 rounded-2xl border border-green/40 bg-green/8 p-4 text-sm leading-relaxed">
          <Check className="mt-0.5 size-4 shrink-0 text-green" aria-hidden="true" />
          {t(sent)}
        </p>
      ) : (
        <form onSubmit={submit} noValidate className="grid gap-5">
          <Field id="fp-email" label="Email" error={error}>
            <input id="fp-email" type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} className="field" aria-invalid={error ? 'true' : undefined} aria-describedby={error ? 'fp-email-error' : undefined} />
          </Field>
          <Button type="submit" disabled={busy || !email} className="w-full sm:w-auto">
            {busy ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Mail className="size-4" aria-hidden="true" />}
            {t('Send reset link')}
          </Button>
        </form>
      )}
      <button type="button" onClick={onBack} className="justify-self-start text-sm font-medium text-blue underline underline-offset-2">
        {t('Back to sign in')}
      </button>
    </div>
  );
}

/** Sets a new password from the link in the reset email, then signs the client in. */
function ResetPassword({ token, onDone, onRestart }) {
  const { t } = useI18n();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [expired, setExpired] = useState(!token);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (password.length < 8) return setError('Please use at least 8 characters.');
    if (password !== confirm) return setError('The two passwords do not match.');
    setBusy(true);
    setError('');
    try {
      onDone(await call('POST', { action: 'reset', token, newPassword: password }));
    } catch (err) {
      if (err.field) setError(err.message);
      else setExpired(true);
      setBusy(false);
    }
  };

  if (expired) {
    return (
      <div className="grid gap-5">
        <p role="alert" className="flex gap-2 text-sm text-danger">
          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {t('This link has expired or has already been used. Please ask for a new one.')}
        </p>
        <Button variant="ghost" onClick={onRestart} className="justify-self-start">
          <Mail className="size-4" aria-hidden="true" />
          {t('Send me a new link')}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <div>
        <h2 className="text-lg font-semibold">{t('Choose a new password')}</h2>
        <p className="mt-1 text-sm text-muted">{t('After saving, you will be signed in.')}</p>
      </div>
      <Field id="rp-password" label="New password" hint="At least 8 characters.">
        <input id="rp-password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className="field" />
      </Field>
      <Field id="rp-confirm" label="Type it again" error={error}>
        <input id="rp-confirm" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="field" aria-invalid={error ? 'true' : undefined} aria-describedby={error ? 'rp-confirm-error' : undefined} />
      </Field>
      <Button type="submit" disabled={busy || !password || !confirm} className="w-full sm:w-auto">
        {busy ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <KeyRound className="size-4" aria-hidden="true" />}
        {t('Save new password')}
      </Button>
    </form>
  );
}

function ChangePassword() {
  const { t } = useI18n();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [msg, setMsg] = useState(null);
  const submit = async (e) => {
    e.preventDefault();
    try {
      await call('POST', { action: 'password', password: current, newPassword: next });
      setMsg({ ok: true, text: 'Your password has been changed.' });
      setCurrent('');
      setNext('');
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    }
  };
  return (
    <form onSubmit={submit} className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
      <Field id="cp-current" label="Current password"><input id="cp-current" type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} className="field" /></Field>
      <Field id="cp-next" label="New password"><input id="cp-next" type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} className="field" /></Field>
      <Button type="submit" variant="ghost" disabled={!current || next.length < 8}>
        <KeyRound className="size-4" aria-hidden="true" />
        {t('Change')}
      </Button>
      {msg && <p role="status" className={`text-sm sm:col-span-3 ${msg.ok ? 'text-green' : 'text-danger'}`}>{t(msg.text)}</p>}
    </form>
  );
}

function MyJourney({ data, onChange, onSignOut }) {
  const { t } = useI18n();
  const [adding, setAdding] = useState('');
  const joined = new Set(data.journeys.map((j) => j.service));
  const more = serviceList.filter((s) => !joined.has(s.id));

  const add = async (service) => {
    setAdding(service);
    try {
      onChange(await call('POST', { action: 'add-service', service }));
    } finally {
      setAdding('');
    }
  };

  return (
    <>
      <JourneySummary journeys={data.journeys} />
      <div className="mt-10">
        <Roadmap journeys={data.journeys} />
      </div>

      {more.length > 0 && (
        <div className="glass mx-auto mt-12 max-w-3xl p-5 md:p-6">
          <h2 className="text-lg font-semibold">{t('Add another service')}</h2>
          <p className="mt-1 text-sm text-muted">{t('Its stops join your trail in date order.')}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {more.map((s) => (
              <Button key={s.id} variant="ghost" disabled={Boolean(adding)} onClick={() => add(s.id)} className="!min-h-11 !py-2">
                {adding === s.id ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
                <span className="size-2 rounded-full" style={{ background: s.color }} aria-hidden="true" />
                {t(s.title)}
              </Button>
            ))}
          </div>
        </div>
      )}

      <div className="glass mx-auto mt-6 max-w-3xl p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold">{data.client.name}</h2>
            <p className="break-all text-sm text-muted">{data.client.email}</p>
          </div>
          <Button variant="ghost" onClick={onSignOut} className="!min-h-11 !py-2">
            <LogOut className="size-4" aria-hidden="true" />
            {t('Sign out')}
          </Button>
        </div>
        <details className="mt-3">
          <summary className="cursor-pointer text-sm font-medium text-blue">{t('Change my password')}</summary>
          <ChangePassword />
        </details>
      </div>

      <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-muted">
        {t('TradeStep does not give investment advice. Every decision about brokers and trading is yours. CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.')}
      </p>
    </>
  );
}

/** Where to go after signing in: the locked tab the visitor asked for, or the dashboard. */
function safeNext(value) {
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') ? value : '/dashboard';
}

export default function Account() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { status, data, refresh, signedIn, signOut } = useClient();
  const next = params.get('next');
  const wanted = next ? mainLinks.find((l) => next.startsWith(l.to)) : null;
  const [mode, setMode] = useState(['signin', 'forgot', 'reset'].includes(params.get('mode')) ? params.get('mode') : 'signup');
  const [forgotEmail, setForgotEmail] = useState('');
  const token = params.get('token') ?? '';
  const isMember = status === 'signedIn';
  usePageMeta(isMember ? 'My Journey' : 'Register', 'Create a free account to open Learn2Trade, How2Sell, Partners/IB and your journey with TradeStep.');

  const ready = (profile) => {
    signedIn(profile);
    navigate(safeNext(next), { replace: true });
  };

  if (isMember) {
    return (
      <AcademyFrame>
        <PageHeader eyebrow="My Journey" title="Your journey with TradeStep" intro="Every step of the services you chose, in order. We tick each stop as it is done." />
        <section className="shell min-h-[40vh] pb-16">
          {data.journeys.length === 0 && (
            <p className="glass mx-auto mb-8 max-w-3xl p-5 text-sm leading-relaxed text-muted">
              {t('You have not chosen a service yet. Add one below and its roadmap appears here.')}
            </p>
          )}
          <MyJourney data={data} onChange={signedIn} onSignOut={async () => { await signOut(); navigate('/'); }} />
        </section>
      </AcademyFrame>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow={wanted ? 'Opens after registration' : 'Client account'}
        title={wanted ? t('Register free to open {tab}', { tab: t(wanted.label) }) : 'Create your free TradeStep account'}
        intro="One account opens every tab: Learn2Trade, How2Sell, Partners/IB, About, Services and your own journey roadmap."
      />
      <section className="shell min-h-[40vh] pb-16">
        {status === 'loading' && (
          <p role="status" className="flex items-center justify-center gap-2 py-10 text-sm text-muted">
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            {t('Loading')}
          </p>
        )}

        {status === 'error' && (
          <div role="alert" className="glass mx-auto max-w-md p-8 text-center">
            <p className="text-sm text-muted">{t('We could not load this right now.')}</p>
            <Button variant="ghost" className="mt-5" onClick={refresh}>
              <RotateCcw className="size-4" aria-hidden="true" />
              {t('Try again')}
            </Button>
          </div>
        )}

        {status === 'signedOut' && (
          <div className="glass mx-auto max-w-2xl p-5 md:p-8">
            {(mode === 'signup' || mode === 'signin') && (
              <div role="group" aria-label={t('Account')} className="mb-6 grid grid-cols-2 gap-1 rounded-2xl border border-line bg-[var(--glass)] p-1.5">
                {[['signup', 'Create account'], ['signin', 'Sign in']].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={mode === id}
                    onClick={() => setMode(id)}
                    className={`min-h-11 rounded-xl px-4 text-sm font-semibold transition-colors ${mode === id ? 'bg-brand text-on-accent' : 'text-muted hover:text-ink'}`}
                  >
                    {t(label)}
                  </button>
                ))}
              </div>
            )}
            {mode === 'signup' && <SignUp onDone={ready} />}
            {mode === 'signin' && <SignIn onDone={ready} onForgot={(email) => { setForgotEmail(email); setMode('forgot'); }} />}
            {mode === 'forgot' && <ForgotPassword initialEmail={forgotEmail} onBack={() => setMode('signin')} />}
            {mode === 'reset' && <ResetPassword token={token} onDone={ready} onRestart={() => setMode('forgot')} />}
            <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-muted">
              <Check className="mt-0.5 size-3.5 shrink-0 text-green" aria-hidden="true" />
              {t('We never ask for trading passwords, card details or ID documents here.')}
            </p>
          </div>
        )}
      </section>
    </>
  );
}
