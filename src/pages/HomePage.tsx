import { lazy, Suspense, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Layers,
  Mail,
  Palette,
  Send,
  Terminal,
  Workflow,
} from 'lucide-react';
import { CONTACT_CONFIG, STUDIO_PROJECTS } from '../data/studioData';
import { useVisitor } from '../context/VisitorContext';
import { useLanguage } from '../context/LanguageContext';
import { sanitizeDisplayUrl, validateContactForm } from '../lib/validation';
import type { ContactInquiryInput } from '../types';
import { SafeImage } from '../components/common/SafeImage';
import { TiltProjectCard } from '../components/common/TiltProjectCard';
import { ProfilePhotoFrame } from '../components/common/ProfilePhotoFrame';
import { SceneErrorBoundary } from '../components/three/SceneErrorBoundary';
import { HeroStaticFallback } from '../components/three/HeroUniverseCanvas';
import { FutureVisionStaticFallback } from '../components/three/FutureVision3D';

gsap.registerPlugin(ScrollTrigger);

const HeroUniverseCanvas = lazy(() => import('../components/three/HeroUniverseCanvas'));
const FutureVision3D = lazy(() => import('../components/three/FutureVision3D'));

const SKILL_ICONS: Record<string, typeof Code2> = {
  frontend: Layers,
  programming: Terminal,
  robotics: Cpu,
  backend: Code2,
  design: Palette,
  automation: Workflow,
};

export function HomePage() {
  const { visitorName } = useVisitor();
  const { t, isRtl } = useLanguage();
  const location = useLocation();
  const pageRef = useRef<HTMLDivElement>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [contactForm, setContactForm] = useState<ContactInquiryInput>({
    senderName: '',
    senderEmail: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactInquiryInput, string>>
  >({});
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  }, [location.hash]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(STUDIO_PROJECTS.map((project) => project.category)));
    return ['All', ...unique];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return STUDIO_PROJECTS;
    return STUDIO_PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactChange = (field: keyof ContactInquiryInput, value: string) => {
    setContactForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedNotice) setSubmittedNotice(null);
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors = validateContactForm(contactForm, t.validation);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;
    setSubmittedNotice(t.contact.form.readyMessage);
  };

  return (
    <div ref={pageRef} id="home" className="relative overflow-x-clip">
      {/* HOME: IMMERSIVE 3D HERO WITH NAME, HEADLINE & PROFILE PHOTO PLACEHOLDER */}
      <section className="relative flex min-h-[calc(100vh-69px)] items-center overflow-hidden border-b border-slate-800/70">
        <SceneErrorBoundary fallback={<HeroStaticFallback />}>
          <Suspense fallback={<HeroStaticFallback />}>
            <HeroUniverseCanvas isRtl={isRtl} />
          </Suspense>
        </SceneErrorBoundary>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#03050d]/92 via-[#03050d]/62 to-transparent rtl:bg-gradient-to-l"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Hero Typography */}
            <div className="space-y-6 lg:col-span-7">
              <p className="hero-stagger font-mono text-xs tracking-[0.2em] text-blue-400">
                {t.hero.eyebrow}
              </p>

              <h1
                className="hero-stagger max-w-2xl font-semibold tracking-tight text-white"
                style={{
                  fontSize: 'clamp(2.5rem, 5.2vw, 4.35rem)',
                  lineHeight: 1.06,
                  textWrap: 'balance',
                }}
              >
                {t.hero.headline}
              </h1>

              <p className="hero-stagger max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
                {t.hero.description}
              </p>

              <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-medium text-white shadow-[0_0_32px_-6px_rgba(59,130,246,0.85)] transition-all hover:brightness-110 whitespace-nowrap shrink-0"
                >
                  {t.hero.primaryCta}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </button>

                <Link
                  to={visitorName ? '/dashboard' : '/enter'}
                  className="inline-flex min-h-12 items-center rounded-xl border border-slate-700/80 bg-[#080d1c]/80 px-6 py-3 text-sm font-medium text-slate-100 backdrop-blur-md transition-colors hover:border-blue-500/60 hover:text-white whitespace-nowrap shrink-0"
                >
                  {visitorName ? t.hero.openDashboard : t.hero.secondaryCta}
                </Link>
              </div>

              {visitorName ? (
                <p className="hero-stagger text-xs text-blue-300">
                  {t.hero.welcomeBack}{' '}
                  <span className="font-semibold text-white">{visitorName}</span>
                </p>
              ) : (
                <p className="hero-stagger text-xs text-slate-400">
                  {t.brand.identity}
                </p>
              )}
            </div>

            {/* Reserved Real Photograph Space */}
            <div className="hero-stagger lg:col-span-5">
              <div className="mx-auto max-w-sm lg:ms-auto lg:me-0">
                <ProfilePhotoFrame
                  label={t.hero.photoLabel}
                  title={t.hero.photoTitle}
                  hint={t.hero.photoHint}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="reveal-section border-b border-slate-800/70 bg-[#050814] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
              {t.about.kicker}
            </p>
            <h2
              className="text-2xl font-semibold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {t.about.statement}
            </h2>
            <p className="text-base leading-relaxed text-slate-300">{t.about.subtext}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-slate-800/80 pt-10 md:grid-cols-3">
            {t.about.pillars.map((pillar) => (
              <div key={pillar.title} className="space-y-2">
                <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS / WHAT'S COMING NEXT SECTION */}
      <section id="projects" className="reveal-section border-b border-slate-800/70 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          {STUDIO_PROJECTS.length === 0 ? (
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
              <div className="h-[340px] lg:col-span-6 lg:h-[420px]">
                <SceneErrorBoundary
                  fallback={<FutureVisionStaticFallback label={t.projects.visionViewportLabel} />}
                >
                  <Suspense
                    fallback={<FutureVisionStaticFallback label={t.projects.visionViewportLabel} />}
                  >
                    <FutureVision3D
                      viewportLabel={t.projects.visionViewportLabel}
                      dragHint={t.projects.visionDragHint}
                    />
                  </Suspense>
                </SceneErrorBoundary>
              </div>

              <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
                <div className="space-y-4">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
                    {t.projects.kicker}
                  </p>
                  <h2
                    className="text-2xl font-semibold tracking-tight text-white sm:text-4xl"
                    style={{ textWrap: 'balance' }}
                  >
                    {t.projects.comingNextTitle}
                  </h2>
                  <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                    {t.projects.comingNextDescription}
                  </p>
                </div>

                <div className="divide-y divide-slate-800/80 border-y border-slate-800/80">
                  {t.projects.visionPillars.map((item) => (
                    <div key={item.label} className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12">
                      <span className="text-xs font-medium text-slate-400 sm:col-span-4">
                        {item.label}
                      </span>
                      <span className="text-sm text-slate-200 sm:col-span-8">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-950/30 px-5 py-2.5 text-sm font-medium text-blue-300 transition-colors hover:bg-blue-900/40 hover:text-white whitespace-nowrap shrink-0"
                  >
                    {t.contact.heading}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="max-w-xl space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
                    {t.projects.kicker}
                  </p>
                  <h2
                    className="text-2xl font-semibold tracking-tight text-white sm:text-4xl"
                    style={{ textWrap: 'balance' }}
                  >
                    {t.projects.heading}
                  </h2>
                  <p className="text-sm text-slate-400 sm:text-base">{t.projects.subheading}</p>
                </div>

                {categories.length > 2 && (
                  <div
                    role="group"
                    aria-label={t.projects.heading}
                    className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/90 bg-[#080d1c] p-1"
                  >
                    {categories.map((category) => {
                      const isActive = selectedCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setSelectedCategory(category)}
                          className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                            isActive
                              ? 'bg-blue-600 text-white'
                              : 'text-slate-400 hover:text-slate-100'
                          }`}
                        >
                          {category === 'All' ? t.projects.filterAll : category}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => {
                  const safeGithub = sanitizeDisplayUrl(project.githubUrl);
                  const safeLiveDemo = sanitizeDisplayUrl(project.liveDemoUrl);
                  return (
                    <TiltProjectCard key={project.slug} accentColor={project.accentColor}>
                      <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-800/80 bg-[#03050d]">
                        <SafeImage
                          src={project.coverImage}
                          alt={project.coverAlt ?? project.title}
                          fallbackLabel={project.title}
                          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.04]"
                          containerClassName="h-full w-full"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                            <span>{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-blue-400">
                              {t.projects.statuses[project.status]}
                            </span>
                          </div>

                          <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                          <p className="text-sm leading-relaxed text-slate-300">
                            {project.shortDescription}
                          </p>

                          {project.technologies.length > 0 && (
                            <p className="text-xs text-slate-400">
                              {project.technologies.join(' · ')}
                            </p>
                          )}
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/70 pt-4">
                          <Link
                            to={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
                          >
                            {t.projects.viewDetails}
                            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                          </Link>

                          <div className="flex items-center gap-4 text-xs text-slate-300">
                            {safeGithub && (
                              <a
                                href={safeGithub}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:text-white"
                              >
                                {t.projects.githubLabel}
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                            {safeLiveDemo && (
                              <a
                                href={safeLiveDemo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:text-white"
                              >
                                {t.projects.liveDemoLabel}
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </TiltProjectCard>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="reveal-section border-b border-slate-800/70 bg-[#050814] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
              {t.skills.kicker}
            </p>
            <h2
              className="text-2xl font-semibold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              {t.skills.heading}
            </h2>
            <p className="text-sm text-slate-400 sm:text-base">{t.skills.subheading}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.skills.categories.map((category) => {
              const Icon = SKILL_ICONS[category.id] ?? Code2;
              return (
                <div
                  key={category.id}
                  className="studio-surface flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-blue-500/40"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-950/35 text-blue-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-white">{category.name}</h3>
                  </div>

                  <div className="mt-5 border-t border-slate-800/80 pt-4">
                    <p className="text-xs leading-6 text-slate-300">
                      {category.items.join(' · ')}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="reveal-section py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-5">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
                  {t.contact.kicker}
                </p>
                <h2
                  className="text-2xl font-semibold tracking-tight text-white sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  {t.contact.heading}
                </h2>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {t.contact.subheading}
                </p>
              </div>

              <div className="space-y-5 border-t border-slate-800/80 pt-6">
                <div className="space-y-1">
                  <p className="text-xs text-slate-400">{t.contact.emailLabel}</p>
                  <a
                    href={`mailto:${CONTACT_CONFIG.emailPlaceholder}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-blue-400"
                  >
                    <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    <span dir="ltr">{CONTACT_CONFIG.emailPlaceholder}</span>
                  </a>
                  <p className="text-xs text-slate-500">{t.contact.emailNote}</p>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs text-slate-400">{t.contact.socialsLabel}</p>
                  {CONTACT_CONFIG.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-[#080d1c] px-4 py-3 transition-colors hover:border-blue-500/40"
                    >
                      <div>
                        <p className="text-sm font-medium text-white">{social.label}</p>
                        <p dir="ltr" className="text-xs text-slate-400">
                          {social.handle}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-slate-400 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="studio-surface rounded-2xl p-6 sm:p-8">
                <form onSubmit={handleContactSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-sm font-medium text-slate-200">
                        {t.contact.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={contactForm.senderName}
                        onChange={(e) => handleContactChange('senderName', e.target.value)}
                        placeholder={t.contact.form.namePlaceholder}
                        className="w-full rounded-xl border border-slate-700/80 bg-[#03050d] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                      />
                      {fieldErrors.senderName && (
                        <p className="text-xs text-rose-400">{fieldErrors.senderName}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-sm font-medium text-slate-200">
                        {t.contact.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        dir="ltr"
                        value={contactForm.senderEmail}
                        onChange={(e) => handleContactChange('senderEmail', e.target.value)}
                        placeholder={t.contact.form.emailPlaceholder}
                        className="w-full rounded-xl border border-slate-700/80 bg-[#03050d] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                      />
                      {fieldErrors.senderEmail && (
                        <p className="text-xs text-rose-400">{fieldErrors.senderEmail}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-200">
                      {t.contact.form.subjectLabel}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={contactForm.subject}
                      onChange={(e) => handleContactChange('subject', e.target.value)}
                      placeholder={t.contact.form.subjectPlaceholder}
                      className="w-full rounded-xl border border-slate-700/80 bg-[#03050d] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                    {fieldErrors.subject && (
                      <p className="text-xs text-rose-400">{fieldErrors.subject}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-sm font-medium text-slate-200">
                      {t.contact.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => handleContactChange('message', e.target.value)}
                      placeholder={t.contact.form.messagePlaceholder}
                      className="w-full rounded-xl border border-slate-700/80 bg-[#03050d] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                    />
                    {fieldErrors.message && (
                      <p className="text-xs text-rose-400">{fieldErrors.message}</p>
                    )}
                  </div>

                  {submittedNotice && (
                    <div
                      role="status"
                      className="space-y-3 rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-4 text-sm text-emerald-200"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <p>{submittedNotice}</p>
                      </div>
                      <a
                        href={`mailto:${CONTACT_CONFIG.emailPlaceholder}?subject=${encodeURIComponent(
                          contactForm.subject
                        )}&body=${encodeURIComponent(
                          `From: ${contactForm.senderName} (${contactForm.senderEmail})\n\n${contactForm.message}`
                        )}`}
                        className="inline-flex items-center gap-1.5 font-medium text-blue-300 underline underline-offset-4 hover:text-blue-200"
                      >
                        {t.contact.form.sendEmailApp}
                        <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                      </a>
                    </div>
                  )}

                  <div className="flex justify-end pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-2.5 text-sm font-medium text-white transition-all hover:brightness-110 whitespace-nowrap shrink-0"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {t.contact.form.submit}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
