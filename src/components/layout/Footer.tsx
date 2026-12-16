import { Link } from 'react-router-dom';
import { useVisitor } from '../../context/VisitorContext';
import { useLanguage } from '../../context/LanguageContext';

export function Footer() {
  const { visitorName } = useVisitor();
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-800/80 bg-[#03050d]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-semibold tracking-wider text-white">{t.brand.name}</p>
          <p className="text-xs text-slate-400">{t.brand.slogan}</p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
          <Link to="/" className="transition-colors hover:text-slate-200">
            {t.nav.home}
          </Link>
          <Link to="/#projects" className="transition-colors hover:text-slate-200">
            {t.nav.projects}
          </Link>
          <Link to="/#skills" className="transition-colors hover:text-slate-200">
            {t.nav.skills}
          </Link>
          <Link
            to={visitorName ? '/dashboard' : '/enter'}
            className="transition-colors hover:text-slate-200"
          >
            {visitorName ? t.nav.mySpace : t.nav.enterMySpace}
          </Link>
          <span className="text-slate-500">
            &copy; {new Date().getFullYear()} {t.footer.rights}
          </span>
        </div>
      </div>
    </footer>
  );
}
