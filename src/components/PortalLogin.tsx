import { useState } from 'react';
import { ArrowLeft, ArrowRight, BriefcaseBusiness, Eye, EyeOff, GraduationCap } from 'lucide-react';
import { EDITORIAL_PHOTOS } from '../data/catalog';
import type { ResolvedTheme } from '../utils/theme';
import { AlfaDeltaMark } from './brandbook/AlfaBrandMarks';

type Audience = 'staff' | 'student';

const AUDIENCES: Array<{
  id: Audience;
  label: string;
  description: string;
  Icon: typeof BriefcaseBusiness;
}> = [
  {
    id: 'staff',
    label: 'Staff',
    description: 'Lecturers, admissions, registry, finance and management',
    Icon: BriefcaseBusiness,
  },
  {
    id: 'student',
    label: 'Student',
    description: 'Applicants and enrolled students',
    Icon: GraduationCap,
  },
];

/**
 * Gate in front of AUC One. No portal screen renders until a session exists,
 * so the role mock-ups cannot be reached by URL or by clicking the CTA.
 * Desktop keeps the split editorial panel; phones get a merged role switch
 * and sign-in form on one screen.
 */
export function PortalLogin({
  resolvedTheme,
  onToggleTheme,
  onGoogleSignIn,
  onExitToPublic,
  onChooseAudience,
}: {
  resolvedTheme: ResolvedTheme;
  onToggleTheme?: () => void;
  onGoogleSignIn: () => Promise<void>;
  onExitToPublic: () => void;
  onChooseAudience: (audience: Audience) => void;
}) {
  const [audience, setAudience] = useState<Audience | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const mobileAudience: Audience = audience ?? 'student';

  const choose = (next: Audience) => {
    setAudience(next);
    setMessage('');
    onChooseAudience(next);
  };

  const handlePasswordSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim() || !password) {
      setMessage('Enter your AUC One email and password.');
      return;
    }
    setMessage('Password sign-in is not enabled in this release. Continue with Google.');
  };

  const handleGoogle = async (role: Audience) => {
    setBusy(true);
    setMessage('');
    try {
      if (!audience) onChooseAudience(role);
      await onGoogleSignIn();
    } catch (error) {
      setMessage(
        error instanceof Error && error.message
          ? `Google sign-in failed: ${error.message}`
          : 'Google sign-in is unavailable right now. Please try again.'
      );
    } finally {
      setBusy(false);
    }
  };

  const emailId = (suffix: string) => 'portal-email-' + suffix;

  const renderForm = (role: Audience, suffix: string) => (
    <>
      <form onSubmit={handlePasswordSubmit} className="mt-4 space-y-3">
        <div>
          <label htmlFor={emailId(suffix)} className="block text-xs font-medium text-[var(--text-primary)]">
            Email
          </label>
          <input
            id={emailId(suffix)}
            type="email"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={role === 'student' ? 'name@student.alfa.edu.my' : 'name@alfa.edu.my'}
            className="mt-1 min-h-[var(--control-h)] w-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-sm focus:border-[var(--accent)]"
          />
        </div>
        <div>
          <label htmlFor={'portal-password-' + suffix} className="block text-xs font-medium text-[var(--text-primary)]">
            Password
          </label>
          <div className="relative mt-1">
            <input
              id={'portal-password-' + suffix}
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="min-h-[var(--control-h)] w-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 pr-11 text-sm focus:border-[var(--accent)]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
        <button
          type="submit"
          className="ds-control w-full border border-[var(--text-primary)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-alt)]"
        >
          Sign in
        </button>
      </form>

      <div className="my-4 flex items-center gap-3 text-xs text-[var(--text-secondary)]">
        <span className="h-px flex-1 bg-[var(--border-subtle)]" />
        or
        <span className="h-px flex-1 bg-[var(--border-subtle)]" />
      </div>

      <button
        type="button"
        onClick={() => handleGoogle(role)}
        disabled={busy}
        className="ds-control inline-flex w-full items-center justify-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--text-primary)] disabled:opacity-60"
      >
        <span aria-hidden="true" className="font-semibold text-[#4285F4]">G</span>
        {busy ? 'Opening Google…' : 'Continue with Google'}
      </button>

      {message && (
        <p role="status" className="mt-4 text-xs leading-relaxed text-[var(--accent)]">
          {message}
        </p>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-page)]">
      {/* Phone chrome: sharp brandbook micro-header */}
      <header className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 lg:hidden">
        <button
          type="button"
          onClick={onExitToPublic}
          className="inline-flex items-center gap-2.5 text-left"
        >
          <AlfaDeltaMark variant="faceted" className="h-5 w-auto" />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold text-[var(--text-primary)]">
            AUC ONE · GATEWAY
          </span>
        </button>
        <div className="flex items-center gap-2">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              className="border border-[var(--border-strong)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-primary)]"
            >
              {resolvedTheme === 'dark' ? 'DARK' : 'LIGHT'}
            </button>
          )}
          <button
            type="button"
            onClick={onExitToPublic}
            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            BOOK
          </button>
        </div>
      </header>

      <div className="grid min-h-[calc(100vh-53px)] lg:min-h-screen lg:grid-cols-2">
        {/* Desktop architectural brandbook panel */}
        <aside className="relative hidden overflow-hidden border-r border-[var(--border-subtle)] bg-[#141312] lg:block">
          <img
            src={EDITORIAL_PHOTOS.brandbookPlazaTwilight.src}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141312] via-[#141312]/55 to-[#141312]/30" aria-hidden="true" />
          <div className="relative flex h-full flex-col justify-between p-10 xl:p-14">
            <div className="inline-flex items-center gap-3">
              <AlfaDeltaMark variant="faceted" className="h-6 w-auto" />
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#F5F1EA]/80">
                ALFA UNIVERSITY COLLEGE · DKU047(B)
              </span>
            </div>

            <div className="max-w-md">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.15em] text-[#F06A7E]">
                PORTAL CHAPTER · 134 SCREENS · 11 ROLES
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.04] tracking-tight text-[#F5F1EA] xl:text-5xl">
                One institutional record for every ALFA journey.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F5F1EA]/80">
                Applicants, enrolled scholars, authorised referral agents, faculty and registry sign in through a single verified gateway.
              </p>
              <dl className="mt-8 grid grid-cols-3 divide-x divide-white/20 border-y border-white/20 py-4">
                <div className="pr-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/65">Programmes</dt>
                  <dd className="mt-1 font-mono text-2xl tabular-nums text-[#F5F1EA]">62</dd>
                </div>
                <div className="px-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/65">Schools</dt>
                  <dd className="mt-1 font-mono text-2xl tabular-nums text-[#F5F1EA]">08</dd>
                </div>
                <div className="pl-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/65">Screens</dt>
                  <dd className="mt-1 font-mono text-2xl tabular-nums text-[#F5F1EA]">134</dd>
                </div>
              </dl>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
              LOT 13, PERSIARAN KEWAJIPAN, USJ 1, SUBANG JAYA
            </p>
          </div>
        </aside>

        {/* Sign-in column */}
        <main className="flex flex-col">
          <div className="hidden items-center justify-between border-b border-[var(--border-subtle)] px-8 py-5 lg:flex xl:px-12">
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--text-secondary)]">
              AUC ONE · VERIFIED ACCESS GATE
            </span>
            <div className="flex items-center gap-3">
              {onToggleTheme && (
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="border border-[var(--border-strong)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
                >
                  EDITION: {resolvedTheme === 'dark' ? 'DARK' : 'LIGHT'}
                </button>
              )}
              <button
                type="button"
                onClick={onExitToPublic}
                className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                RETURN TO BRANDBOOK
              </button>
            </div>
          </div>

          <div className="flex flex-1 items-start justify-center px-4 pb-8 pt-7 sm:px-8 lg:items-center lg:px-12 lg:py-10">
            <div className="w-full max-w-[380px]">
              {/* Desktop: two-step role choice, unchanged */}
              <div className="hidden lg:block">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent)]">AUC One</p>
                <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[var(--text-primary)] sm:text-[34px]">
                  {audience ? `${audience === 'staff' ? 'Staff' : 'Student'} sign-in` : 'Sign in'}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {audience
                    ? 'Use your authorised ALFA account. Google Workspace accounts are verified by IT.'
                    : 'Choose your account type to continue. Portal screens are private.'}
                </p>

                {!audience ? (
                  <div className="mt-7 space-y-3">
                    {AUDIENCES.map(({ id, label, description, Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => choose(id)}
                        className="group flex w-full items-center gap-3 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-left transition-colors hover:border-[var(--text-primary)]"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-page)]">
                          <Icon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-[var(--text-primary)]">{label}</span>
                          <span className="mt-0.5 block text-xs leading-snug text-[var(--text-secondary)]">{description}</span>
                        </span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => {
                        setAudience(null);
                        setMessage('');
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Change account type
                    </button>
                    {renderForm(audience, 'd')}
                  </div>
                )}
              </div>

              {/* Phone: role switch and form on one screen */}
              <div className="lg:hidden">
                <h1 className="font-serif text-[32px] font-normal leading-tight tracking-tight text-[var(--text-primary)]">
                  Sign in
                </h1>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Portal screens are private. Choose your account type.
                </p>

                <div role="tablist" aria-label="Account type" className="mt-5 grid grid-cols-2 border border-[var(--border-strong)]">
                  {AUDIENCES.map(({ id, label }) => {
                    const active = mobileAudience === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        id={'login-tab-' + id}
                        aria-selected={active}
                        aria-controls="login-form-mobile"
                        onClick={() => choose(id)}
                        className={`min-h-[var(--control-h)] px-3 text-sm font-medium transition-colors ${
                          active
                            ? 'bg-[var(--accent-solid)] text-[var(--accent-contrast)]'
                            : 'bg-[var(--bg-surface)] text-[var(--text-primary)]'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5" id="login-form-mobile" role="tabpanel" aria-labelledby={'login-tab-' + mobileAudience}>
                  {renderForm(mobileAudience, 'm')}
                </div>

                <p className="mt-6 border-t border-[var(--border-subtle)] pt-4 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  Authorised ALFA accounts only · IT support{' '}
                  <a href="mailto:it@alfa.edu.my" className="text-[var(--accent)] hover:underline">it@alfa.edu.my</a>
                </p>
              </div>


            </div>
          </div>
        </main>
      </div>
    </div>
  );
}