import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useVisitor } from '../../context/VisitorContext';
import { useLanguage } from '../../context/LanguageContext';
import { HoverLink } from '../common/HoverLink';
import { LanguageSelector } from '../common/LanguageSelector';

export function Navbar() {
  const { visitorName, logout } = useVisitor();
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDashboard = location.pathname.startsWith('/dashboard');

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/', { replace: true });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#03050d]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3.5">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="text-base font-semibold tracking-[0.1em] text-white transition-colors hover:text-blue-400 whitespace-nowrap shrink-0"
        >
          {t.brand.name}
        </Link>

        {/* Zone 2: Concise Navigation Links */}
        {!isDashboard ? (
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300"
          >
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="group cursor-pointer py-1 hover:text-white whitespace-nowrap shrink-0"
            >
              <HoverLink text={t.nav.home} />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="group cursor-pointer py-1 hover:text-white whitespace-nowrap shrink-0"
            >
              <HoverLink text={t.nav.about} />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group cursor-pointer py-1 hover:text-white whitespace-nowrap shrink-0"
            >
              <HoverLink text={t.nav.projects} />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('skills')}
              className="group cursor-pointer py-1 hover:text-white whitespace-nowrap shrink-0"
            >
              <HoverLink text={t.nav.skills} />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group cursor-pointer py-1 hover:text-white whitespace-nowrap shrink-0"
            >
              <HoverLink text={t.nav.contact} />
            </button>
          </nav>
        ) : (
          <nav
            aria-label="Dashboard navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300"
          >
            <Link
              to="/"
              className="py-1 transition-colors hover:text-white whitespace-nowrap shrink-0"
            >
              {t.nav.portfolio}
            </Link>
            <Link
              to="/dashboard"
              className={`py-1 transition-colors hover:text-white whitespace-nowrap shrink-0 ${
                location.pathname === '/dashboard' ? 'text-blue-400' : ''
              }`}
            >
              {t.nav.dashboard}
            </Link>
            <Link
              to="/dashboard/profile"
              className={`py-1 transition-colors hover:text-white whitespace-nowrap shrink-0 ${
                location.pathname === '/dashboard/profile' ? 'text-blue-400' : ''
              }`}
            >
              {t.nav.editName}
            </Link>
            <Link
              to="/dashboard/workspace"
              className={`py-1 transition-colors hover:text-white whitespace-nowrap shrink-0 ${
                location.pathname === '/dashboard/workspace' ? 'text-blue-400' : ''
              }`}
            >
              {t.nav.myProjects}
            </Link>
          </nav>
        )}

        {/* Zone 3: Language Selector + Primary Action */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageSelector variant="dropdown" />

          {visitorName ? (
            isDashboard ? (
              <button
                type="button"
                onClick={handleLogout}
                className="cursor-pointer rounded-lg border border-slate-700/80 bg-slate-900/70 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0"
              >
                {t.nav.logout}
              </button>
            ) : (
              <Link
                to="/dashboard"
                className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-medium text-white shadow-[0_0_24px_-6px_rgba(59,130,246,0.75)] transition-all hover:brightness-110 whitespace-nowrap shrink-0"
              >
                {t.nav.mySpace}
              </Link>
            )
          ) : (
            <Link
              to="/enter"
              className="rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-medium text-white shadow-[0_0_24px_-6px_rgba(59,130,246,0.75)] transition-all hover:brightness-110 whitespace-nowrap shrink-0"
            >
              {t.nav.enterMySpace}
            </Link>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSelector variant="dropdown" />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-200"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-800/80 bg-[#03050d] px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {!isDashboard ? (
              <>
                <button
                  type="button"
                  onClick={() => scrollToSection('home')}
                  className="flex min-h-11 items-center text-start text-sm font-medium text-slate-200 hover:text-white"
                >
                  {t.nav.home}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('about')}
                  className="flex min-h-11 items-center text-start text-sm font-medium text-slate-200 hover:text-white"
                >
                  {t.nav.about}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="flex min-h-11 items-center text-start text-sm font-medium text-slate-200 hover:text-white"
                >
                  {t.nav.projects}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('skills')}
                  className="flex min-h-11 items-center text-start text-sm font-medium text-slate-200 hover:text-white"
                >
                  {t.nav.skills}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="flex min-h-11 items-center text-start text-sm font-medium text-slate-200 hover:text-white"
                >
                  {t.nav.contact}
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-center text-sm font-medium text-slate-200 hover:text-white"
                >
                  {t.nav.portfolio}
                </Link>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-center text-sm font-medium text-slate-200 hover:text-white"
                >
                  {t.nav.dashboard}
                </Link>
                <Link
                  to="/dashboard/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-center text-sm font-medium text-slate-200 hover:text-white"
                >
                  {t.nav.editName}
                </Link>
                <Link
                  to="/dashboard/workspace"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-center text-sm font-medium text-slate-200 hover:text-white"
                >
                  {t.nav.myProjects}
                </Link>
              </>
            )}

            <div className="mt-3 flex flex-col gap-2 border-t border-slate-800/80 pt-3">
              {visitorName ? (
                <>
                  {!isDashboard && (
                    <Link
                      to="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-11 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-sm font-medium text-white"
                    >
                      {t.nav.mySpace} ({visitorName})
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex min-h-11 items-center justify-center rounded-lg border border-slate-700 text-sm font-medium text-slate-200"
                  >
                    {t.nav.logout}
                  </button>
                </>
              ) : (
                <Link
                  to="/enter"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-sm font-medium text-white"
                >
                  {t.nav.enterMySpace}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
