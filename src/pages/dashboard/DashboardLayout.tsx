import { lazy, Suspense, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  LayoutDashboard,
  LogOut,
  Menu,
  UserPen,
  X,
} from 'lucide-react';
import { useVisitor } from '../../context/VisitorContext';
import { useLanguage } from '../../context/LanguageContext';
import { SceneErrorBoundary } from '../../components/three/SceneErrorBoundary';
import { LanguageSelector } from '../../components/common/LanguageSelector';

const AmbientSpaceCanvas = lazy(() => import('../../components/three/AmbientSpaceCanvas'));

export function DashboardLayout() {
  const { visitorName, logout } = useVisitor();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const displayName = visitorName ?? 'Visitor';
  const initials = displayName
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  const sidebarLinks = [
    { to: '/dashboard', label: t.nav.dashboard, icon: LayoutDashboard, end: true },
    { to: '/dashboard/profile', label: t.nav.editName, icon: UserPen, end: false },
    { to: '/dashboard/workspace', label: t.nav.myProjects, icon: Bookmark, end: false },
  ];

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between p-5">
      <div className="space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800/80 pb-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/40 bg-gradient-to-br from-blue-600/25 to-violet-600/25 text-sm font-semibold text-blue-200">
            {initials || 'YP'}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{displayName}</p>
            <p className="truncate text-xs text-slate-400">{t.dashboard.kicker}</p>
          </div>
        </div>

        <nav aria-label="Dashboard navigation" className="space-y-1">
          {sidebarLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border border-blue-500/35 bg-blue-600/15 text-blue-300'
                      : 'border border-transparent text-slate-300 hover:bg-slate-900/70 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-slate-800/80 pt-4">
          <LanguageSelector variant="inline" />
        </div>
      </div>

      <div className="space-y-2 border-t border-slate-800/80 pt-5">
        <Link
          to="/"
          onClick={() => setSidebarOpen(false)}
          className="flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-medium text-slate-300 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
          {t.dashboard.explorePortfolio}
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.dashboard.logout}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-[calc(100vh-140px)] overflow-hidden">
      <SceneErrorBoundary
        fallback={<div className="pointer-events-none absolute inset-0 -z-10 studio-grid-bg opacity-50" />}
      >
        <Suspense
          fallback={<div className="pointer-events-none absolute inset-0 -z-10 studio-grid-bg opacity-50" />}
        >
          <AmbientSpaceCanvas />
        </Suspense>
      </SceneErrorBoundary>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-8 lg:py-10">
        <div className="mb-6 flex items-center justify-between rounded-xl border border-slate-800/80 bg-[#080d1c]/90 px-4 py-3 lg:hidden">
          <span className="text-sm font-semibold text-white">
            {t.dashboard.mobileGreeting} {displayName}
          </span>
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-expanded={sidebarOpen}
            aria-label="Toggle dashboard navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200"
          >
            {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {sidebarOpen && (
          <div className="mb-6 rounded-2xl border border-slate-800/80 bg-[#080d1c]/95 lg:hidden">
            {renderSidebarContent()}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="studio-glass sticky top-24 rounded-2xl">
              {renderSidebarContent()}
            </div>
          </aside>

          <main className="min-w-0 lg:col-span-9">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
