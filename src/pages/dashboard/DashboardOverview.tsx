import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bookmark, CheckCircle2, LogOut, UserPen } from 'lucide-react';
import { useVisitor } from '../../context/VisitorContext';
import { useLanguage } from '../../context/LanguageContext';
import { STUDIO_PROJECTS } from '../../data/studioData';
import { extractDisplayName } from '../../lib/validation';
import { TiltProjectCard } from '../../components/common/TiltProjectCard';
import { ProfilePhotoFrame } from '../../components/common/ProfilePhotoFrame';
import { LanguageSelector } from '../../components/common/LanguageSelector';

export function DashboardOverview() {
  const { visitorName, savedProjectSlugs, updateVisitorName, logout } = useVisitor();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(visitorName ?? '');
  const [nameError, setNameError] = useState<string | null>(null);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  const displayName = visitorName ?? 'Visitor';

  const handleSaveName = (e: FormEvent) => {
    e.preventDefault();
    const { displayName: nextName, error } = extractDisplayName(nameDraft, t.welcome);
    if (error || !nextName) {
      setNameError(error ?? t.welcome.validationEmpty);
      return;
    }

    updateVisitorName(nameDraft);
    setEditingName(false);
    setNameError(null);
    setSavedFeedback(t.dashboard.nameUpdatedToast);
  };

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  return (
    <div className="space-y-8">
      {/* Personalized Welcome Header */}
      <div className="studio-glass rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <ProfilePhotoFrame
              label={t.dashboard.photoTitle}
              title={displayName}
              hint={t.dashboard.photoCaption}
              compact
            />

            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
                {t.dashboard.kicker}
              </p>
              <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {t.dashboard.welcomePrefix} {displayName}
              </h1>
              <p className="text-xs text-slate-300">{t.dashboard.localNotice}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-700/80 bg-[#050814]/80 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-blue-500/50 hover:text-white whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              {t.dashboard.explorePortfolio}
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-rose-500/50 hover:text-rose-200 whitespace-nowrap shrink-0"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              {t.dashboard.logout}
            </button>
          </div>
        </div>
      </div>

      {/* Profile Overview, Edit Name & Language Switcher */}
      <div className="studio-glass rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div>
            <h2 className="text-lg font-semibold text-white">{t.dashboard.profileTitle}</h2>
            <p className="mt-1 text-xs text-slate-400">{t.dashboard.photoCaption}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LanguageSelector variant="dropdown" />
            {!editingName && (
              <button
                type="button"
                onClick={() => {
                  setNameDraft(displayName);
                  setEditingName(true);
                  setSavedFeedback(null);
                }}
                className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0"
              >
                <UserPen className="h-3.5 w-3.5" aria-hidden="true" />
                {t.dashboard.editNameButton}
              </button>
            )}
          </div>
        </div>

        {editingName ? (
          <form onSubmit={handleSaveName} noValidate className="mt-5 max-w-md space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="inline-edit-name" className="block text-xs font-medium text-slate-300">
                {t.welcome.inputLabel}
              </label>
              <input
                id="inline-edit-name"
                type="text"
                value={nameDraft}
                onChange={(e) => {
                  setNameDraft(e.target.value);
                  if (nameError) setNameError(null);
                }}
                placeholder={t.welcome.inputPlaceholder}
                className="w-full rounded-xl border border-slate-700/80 bg-[#03050d] px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
              {nameError && <p className="text-xs text-rose-400">{nameError}</p>}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="min-h-10 cursor-pointer rounded-xl bg-blue-600 px-5 py-2 text-xs font-medium text-white hover:bg-blue-500"
              >
                {t.dashboard.saveNameButton}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingName(false);
                  setNameError(null);
                }}
                className="min-h-10 cursor-pointer rounded-xl border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
              >
                {t.dashboard.cancelButton}
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800/80 bg-[#050814]/70 p-4">
              <p className="text-xs text-slate-400">{t.dashboard.enteredNameLabel}</p>
              <p className="mt-1 text-base font-semibold text-white">{displayName}</p>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-[#050814]/70 p-4">
              <p className="text-xs text-slate-400">{t.dashboard.savedCountLabel}</p>
              <p className="mt-1 font-mono text-base font-semibold tabular-nums text-white">
                {savedProjectSlugs.length}
              </p>
            </div>
          </div>
        )}

        {savedFeedback && (
          <div role="status" className="mt-4 flex items-center gap-2 text-xs text-emerald-300">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>{savedFeedback}</span>
          </div>
        )}
      </div>

      {/* My Projects */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-white">{t.dashboard.myProjectsTitle}</h2>
          <Link
            to="/dashboard/workspace"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300"
          >
            <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
            {t.dashboard.manageProjects}
          </Link>
        </div>

        {STUDIO_PROJECTS.length === 0 ? (
          <div className="studio-glass rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-white">
                  {t.dashboard.emptyProjectsTitle}
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-slate-300">
                  {t.dashboard.emptyProjectsDesc}
                </p>
              </div>
              <Link
                to="/#projects"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-950/30 px-4 py-2 text-xs font-medium text-blue-300 transition-colors hover:bg-blue-900/40 hover:text-white whitespace-nowrap shrink-0"
              >
                {t.dashboard.explorePortfolio}
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {STUDIO_PROJECTS.map((project) => (
              <TiltProjectCard key={project.slug} accentColor={project.accentColor}>
                <div className="flex h-full flex-col justify-between p-5">
                  <div className="space-y-2">
                    <p className="text-xs text-slate-400">
                      {project.category} ·{' '}
                      <span className="text-blue-400">{t.projects.statuses[project.status]}</span>
                    </p>
                    <h3 className="text-base font-semibold text-white">{project.title}</h3>
                    <p className="text-xs leading-relaxed text-slate-300">
                      {project.shortDescription}
                    </p>
                  </div>

                  <Link
                    to={`/projects/${project.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300"
                  >
                    {t.dashboard.openProject}
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </TiltProjectCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
