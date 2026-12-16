import { lazy, Suspense, useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useVisitor } from '../context/VisitorContext';
import { useLanguage } from '../context/LanguageContext';
import { extractDisplayName } from '../lib/validation';
import { SceneErrorBoundary } from '../components/three/SceneErrorBoundary';
import { LanguageSelector } from '../components/common/LanguageSelector';

const AmbientSpaceCanvas = lazy(() => import('../components/three/AmbientSpaceCanvas'));

export function WelcomeEntryPage() {
  const { visitorName, enterSpace } = useVisitor();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [nameInput, setNameInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (visitorName) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { displayName, error: validationError } = extractDisplayName(nameInput, t.welcome);
    if (validationError || !displayName) {
      setError(validationError ?? t.welcome.validationEmpty);
      return;
    }

    try {
      enterSpace(nameInput);
      navigate('/dashboard', { replace: true });
    } catch {
      setError(t.welcome.validationEmpty);
    }
  };

  return (
    <div className="relative flex min-h-[calc(100vh-74px)] items-center justify-center overflow-hidden px-6 py-16">
      <SceneErrorBoundary fallback={<div className="pointer-events-none absolute inset-0 -z-10 studio-grid-bg opacity-60" />}>
        <Suspense fallback={<div className="pointer-events-none absolute inset-0 -z-10 studio-grid-bg opacity-60" />}>
          <AmbientSpaceCanvas />
        </Suspense>
      </SceneErrorBoundary>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-blue-600/20 via-violet-600/15 to-transparent blur-3xl"
      />

      <div className="relative z-10 w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <LanguageSelector variant="inline" />
        </div>

        <div className="space-y-3 text-center">
          <p className="font-mono text-xs tracking-[0.24em] text-blue-400">
            {t.brand.name}
          </p>
          <h1
            className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {t.welcome.headline}
          </h1>
          <p className="text-sm leading-relaxed text-slate-300">{t.welcome.subtitle}</p>
        </div>

        <div className="studio-glass rounded-2xl p-6 shadow-[0_24px_60px_-24px_rgba(37,99,235,0.45)] sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="visitor-name-input" className="block text-sm font-medium text-slate-200">
                {t.welcome.inputLabel}
              </label>
              <input
                id="visitor-name-input"
                type="text"
                autoFocus
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={t.welcome.inputPlaceholder}
                aria-invalid={Boolean(error)}
                className="w-full rounded-xl border border-slate-700/80 bg-[#03050d]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
              {error && (
                <p role="alert" className="text-xs text-rose-400">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              data-cursor="interactive"
              className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-medium text-white shadow-[0_0_28px_-6px_rgba(59,130,246,0.75)] transition-all hover:brightness-110"
            >
              <span>{t.welcome.submitButton}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </form>
        </div>

        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            {t.welcome.backToPortfolio}
          </Link>
        </div>
      </div>
    </div>
  );
}
