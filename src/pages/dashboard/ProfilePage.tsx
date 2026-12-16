import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useVisitor } from '../../context/VisitorContext';
import { useLanguage } from '../../context/LanguageContext';
import { extractDisplayName } from '../../lib/validation';

export function ProfilePage() {
  const { visitorName, updateVisitorName } = useVisitor();
  const { t } = useLanguage();
  const [nameInput, setNameInput] = useState(visitorName ?? '');
  const [error, setError] = useState<string | null>(null);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSavedMessage(null);
    const { displayName, error: validationError } = extractDisplayName(nameInput, t.welcome);
    if (validationError || !displayName) {
      setError(validationError ?? t.welcome.validationEmpty);
      return;
    }

    updateVisitorName(nameInput);
    setError(null);
    setSavedMessage(t.dashboard.nameUpdatedToast);
  };

  return (
    <div className="space-y-6">
      <div className="studio-glass rounded-2xl p-6 sm:p-8">
        <div className="border-b border-slate-800/80 pb-5">
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            {t.dashboard.editPageTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-400">{t.dashboard.editPageDesc}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 max-w-md space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="profile-display-name" className="block text-sm font-medium text-slate-200">
              {t.welcome.inputLabel}
            </label>
            <input
              id="profile-display-name"
              type="text"
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (error) setError(null);
              }}
              placeholder={t.welcome.inputPlaceholder}
              className="w-full rounded-xl border border-slate-700/80 bg-[#03050d] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
            {error && <p className="text-xs text-rose-400">{error}</p>}
          </div>

          {savedMessage && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-3.5 text-sm text-emerald-200"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{savedMessage}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="min-h-11 cursor-pointer rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-2.5 text-sm font-medium text-white transition-all hover:brightness-110"
            >
              {t.dashboard.saveNameButton}
            </button>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              {t.dashboard.backToOverview}
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
