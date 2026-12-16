import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { useVisitor } from '../../context/VisitorContext';
import { useLanguage } from '../../context/LanguageContext';
import { STUDIO_PROJECTS } from '../../data/studioData';

export function WorkspacePage() {
  const { savedProjectSlugs, toggleSavedProject } = useVisitor();
  const { t } = useLanguage();
  const savedSet = new Set(savedProjectSlugs);

  return (
    <div className="space-y-6">
      <div className="studio-glass rounded-2xl p-6 sm:p-8">
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          {t.dashboard.workspaceTitle}
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">{t.dashboard.workspaceDesc}</p>

        {STUDIO_PROJECTS.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-800 bg-[#050814]/60 p-8 text-center">
            <h2 className="text-base font-semibold text-white">{t.dashboard.emptyProjectsTitle}</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-400">
              {t.dashboard.noBookmarksDesc}
            </p>
            <Link
              to="/#projects"
              className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-950/30 px-4 py-2 text-xs font-medium text-blue-300 transition-colors hover:bg-blue-900/40 hover:text-white"
            >
              {t.dashboard.explorePortfolio}
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            <div>
              <h2 className="text-sm font-medium text-slate-200">{t.dashboard.bookmarksTitle}</h2>
              {savedProjectSlugs.length === 0 ? (
                <div className="mt-3 rounded-xl border border-dashed border-slate-800 bg-[#050814]/60 p-6 text-center">
                  <p className="text-sm font-medium text-slate-200">
                    {t.dashboard.noBookmarksTitle}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{t.dashboard.noBookmarksDesc}</p>
                </div>
              ) : (
                <div className="mt-3 divide-y divide-slate-800/80 rounded-xl border border-slate-800/80 bg-[#050814]/60">
                  {savedProjectSlugs.map((slug) => {
                    const project = STUDIO_PROJECTS.find((p) => p.slug === slug);
                    if (!project) return null;
                    return (
                      <div
                        key={project.slug}
                        className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                      >
                        <div>
                          <Link
                            to={`/projects/${project.slug}`}
                            className="text-sm font-semibold text-white hover:text-blue-400"
                          >
                            {project.title}
                          </Link>
                          <p className="mt-0.5 text-xs text-slate-400">
                            {project.category} · {t.projects.statuses[project.status]}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleSavedProject(project.slug)}
                          className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-rose-500/50 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {t.dashboard.removeBookmark}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="border-t border-slate-800/80 pt-6">
              <h2 className="text-sm font-medium text-slate-200">{t.dashboard.catalogTitle}</h2>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {STUDIO_PROJECTS.map((project) => {
                  const isSaved = savedSet.has(project.slug);
                  return (
                    <div
                      key={project.slug}
                      className="flex flex-col justify-between rounded-xl border border-slate-800/80 bg-[#050814]/70 p-4"
                    >
                      <div>
                        <p className="text-xs text-slate-400">{project.category}</p>
                        <Link
                          to={`/projects/${project.slug}`}
                          className="mt-1 block text-sm font-semibold text-white hover:text-blue-400"
                        >
                          {project.title}
                        </Link>
                        <p className="mt-1 text-xs text-blue-400">
                          {t.projects.statuses[project.status]}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSavedProject(project.slug)}
                        className={`mt-4 inline-flex min-h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                          isSaved
                            ? 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                            : 'bg-blue-600 text-white hover:bg-blue-500'
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                        {isSaved ? t.dashboard.savedBadge : t.dashboard.saveBookmark}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
