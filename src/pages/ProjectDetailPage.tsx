import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, BookmarkCheck, ExternalLink } from 'lucide-react';
import { STUDIO_PROJECTS } from '../data/studioData';
import { useVisitor } from '../context/VisitorContext';
import { useLanguage } from '../context/LanguageContext';
import { sanitizeDisplayUrl } from '../lib/validation';
import { SafeImage } from '../components/common/SafeImage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { visitorName, savedProjectSlugs, toggleSavedProject } = useVisitor();
  const { t } = useLanguage();
  const project = STUDIO_PROJECTS.find((item) => item.slug === slug);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-20">
        <div className="studio-surface rounded-2xl p-8 text-center">
          <h1 className="text-2xl font-semibold text-white">{t.projects.notFoundTitle}</h1>
          <p className="mt-2 text-sm text-slate-400">{t.projects.notFoundDesc}</p>
          <Link
            to="/#projects"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            {t.projects.backToProjects}
          </Link>
        </div>
      </div>
    );
  }

  const isSaved = savedProjectSlugs.includes(project.slug);
  const safeGithub = sanitizeDisplayUrl(project.githubUrl);
  const safeLiveDemo = sanitizeDisplayUrl(project.liveDemoUrl);

  const handleBookmark = () => {
    toggleSavedProject(project.slug);
    setFeedback(isSaved ? t.projects.removedToast : t.projects.savedToast);
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 lg:py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          {t.projects.backToProjects}
        </Link>

        {visitorName ? (
          <button
            type="button"
            onClick={handleBookmark}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-[#080d1c] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-blue-500/50 hover:text-white"
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="h-4 w-4 text-blue-400" aria-hidden="true" />
                {t.projects.savedLocal}
              </>
            ) : (
              <>
                <Bookmark className="h-4 w-4 text-slate-400" aria-hidden="true" />
                {t.projects.saveLocal}
              </>
            )}
          </button>
        ) : (
          <Link
            to="/enter"
            className="text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
          >
            {t.projects.enterToSave}
          </Link>
        )}
      </div>

      {feedback && (
        <p role="status" className="mb-6 text-xs text-blue-300">
          {feedback}
        </p>
      )}

      <div className="space-y-10">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-blue-400">
              {t.projects.statuses[project.status]}
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {project.title}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {project.overview ?? project.shortDescription}
          </p>

          {(safeGithub || safeLiveDemo) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {safeLiveDemo && (
                <a
                  href={safeLiveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-all hover:brightness-110"
                >
                  {t.projects.liveDemoLabel}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {safeGithub && (
                <a
                  href={safeGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-700 bg-[#080d1c] px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-blue-500/50 hover:text-white"
                >
                  {t.projects.githubLabel}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-[#080d1c]">
          <div className="aspect-[16/9] w-full">
            <SafeImage
              src={project.coverImage}
              alt={project.coverAlt ?? project.title}
              fallbackLabel={project.title}
              className="h-full w-full object-cover"
              containerClassName="h-full w-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="studio-surface rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-white">{t.projects.overviewHeading}</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {project.overview ?? project.shortDescription}
            </p>
          </div>

          <div className="studio-surface rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-white">{t.projects.technologiesHeading}</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {project.technologies.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
