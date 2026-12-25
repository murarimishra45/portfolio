import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Copy,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Printer,
  Send,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { RESUME_DATA, type ProjectItem } from './data/resume';
import { StackBubbles } from './components/StackBubbles';
import { ProjectArtwork } from './components/ProjectArtwork';
import { ProjectDrawer } from './components/ProjectDrawer';
import { PrintResume } from './components/PrintResume';
import { AnimatedCounter, EASE_OUT_EXPO } from './components/motion/primitives';

const SLIDES = [
  { id: 'intro', label: 'Intro', href: '#intro' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState<string>('intro');
  const [overLightSection, setOverLightSection] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [contactName, setContactName] = useState('');
  const [contactSender, setContactSender] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  const headerRef = useRef<HTMLElement>(null);

  // Track active slide & adapt header / dots over the cream #stack band
  useEffect(() => {
    const onScroll = () => {
      const stackEl = document.getElementById('stack');
      if (stackEl) {
        const rect = stackEl.getBoundingClientRect();
        const headerHeight = headerRef.current?.offsetHeight ?? 68;
        setOverLightSection(rect.top <= headerHeight / 2 && rect.bottom >= headerHeight / 2);
      }

      const midpoint = window.innerHeight * 0.45;
      for (const slide of SLIDES) {
        const el = document.getElementById(slide.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midpoint && rect.bottom >= midpoint) {
          setActiveSlide(slide.id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Close contact modal on Escape
  useEffect(() => {
    if (!contactModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setContactModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [contactModalOpen]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2400);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.email);
      showToast(`Copied ${RESUME_DATA.email}`);
    } catch {
      window.location.href = RESUME_DATA.emailHref;
    }
  }, [showToast]);

  const handlePrintResume = useCallback(() => {
    window.print();
  }, []);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Hello Krishna — Inquiry from ${contactName.trim() || 'a visitor'}`,
    );
    const bodyLines = [
      contactMessage.trim() ||
        'Hi Krishna, I saw your portfolio and would love to connect regarding a Software Engineer opportunity.',
      '',
      `— ${contactName.trim() || 'Sender'}`,
      contactSender.trim() ? `Reply-to: ${contactSender.trim()}` : '',
    ].filter(Boolean);
    showToast('Opening your email client...');
    window.location.href = `mailto:${RESUME_DATA.email}?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join('\n'),
    )}`;
  };

  const dotsOnLight = activeSlide === 'stack';

  return (
    <MotionConfig reducedMotion="user">
      <div className="web-app-shell relative min-h-screen bg-[#050712] text-[#f4f6fb]">
        {/* Adaptive Minimal Navigation */}
        <header
          ref={headerRef}
          className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
            overLightSection
              ? 'bg-[#f5f3ec]/88 text-[#0b1233] backdrop-blur-md'
              : 'bg-[#050712]/72 text-[#f4f6fb] backdrop-blur-md'
          }`}
        >
          <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
            <a
              href="#intro"
              className="truncate font-serif text-lg font-semibold tracking-tight transition-opacity hover:opacity-80 sm:text-xl"
            >
              Krishna Murari Mishra
              <span className={overLightSection ? 'text-[#3c6ef5]' : 'text-[#6c92ff]'}>.</span>
            </a>

            <nav className="hidden items-center gap-7 sm:flex" aria-label="Slide navigation">
              {SLIDES.map((slide) => {
                const isActive = activeSlide === slide.id;
                return (
                  <a
                    key={slide.id}
                    href={slide.href}
                    className={`relative text-sm transition-colors ${
                      overLightSection
                        ? isActive
                          ? 'font-medium text-[#0b1233]'
                          : 'text-[#0b1233]/65 hover:text-[#0b1233]'
                        : isActive
                          ? 'font-medium text-white'
                          : 'text-[#f4f6fb]/65 hover:text-white'
                    }`}
                  >
                    {slide.label}
                    {isActive ? (
                      <motion.span
                        layoutId="headerSlideUnderline"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className={`absolute -bottom-1 left-0 right-0 h-[1.5px] rounded-full ${
                          overLightSection ? 'bg-[#3c6ef5]' : 'bg-[#6c92ff]'
                        }`}
                      />
                    ) : null}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full sm:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <AnimatePresence>
            {mobileMenuOpen ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className={`overflow-hidden border-b sm:hidden ${
                  overLightSection
                    ? 'border-[#ded9cb] bg-[#f5f3ec]'
                    : 'border-[#192347] bg-[#060917]'
                }`}
              >
                <nav className="flex flex-col gap-1 px-5 py-4">
                  {SLIDES.map((slide, i) => (
                    <a
                      key={slide.id}
                      href={slide.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-2.5 font-serif text-xl"
                    >
                      <span>{slide.label}</span>
                      <span className="font-mono text-xs opacity-55">0{i + 1}</span>
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handlePrintResume();
                    }}
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#6c92ff] px-5 py-2.5 text-sm font-medium text-white"
                  >
                    <Printer className="h-4 w-4" />
                    Resume PDF
                  </button>
                </nav>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </header>

        {/* Right-edge Slide Navigation Dots (Desktop) */}
        <nav
          aria-label="Slide progress"
          className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3.5 md:flex"
        >
          {SLIDES.map((slide, idx) => {
            const isActive = activeSlide === slide.id;
            return (
              <a
                key={slide.id}
                href={slide.href}
                aria-label={`Jump to slide ${idx + 1}: ${slide.label}`}
                className="group flex items-center gap-2.5"
              >
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.16em] opacity-0 transition-all duration-200 group-hover:opacity-100 ${
                    dotsOnLight ? 'text-[#0b1233]/75' : 'text-[#c9d6f8]'
                  }`}
                >
                  0{idx + 1} {slide.label}
                </span>
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'h-6 w-2 bg-[#6c92ff] shadow-[0_0_12px_rgba(108,146,255,0.7)]'
                      : dotsOnLight
                        ? 'h-2 w-2 bg-[#0b1233]/25 group-hover:bg-[#3c6ef5]'
                        : 'h-2 w-2 bg-white/25 group-hover:bg-white/70'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <main>
          {/* SLIDE 1 — INTRO (SIGNATURE BLUE ARCH) */}
          <section
            id="intro"
            className="relative flex min-h-screen snap-start flex-col items-center justify-center overflow-hidden bg-[#050712] px-5 pb-16 pt-28 sm:px-8 lg:px-10"
          >
            <div aria-hidden="true" className="arch-aura pointer-events-none absolute inset-0" />

            <div className="relative mx-auto w-full max-w-6xl">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-4">
                {/* Left Floating Stats (Desktop) */}
                <div className="hidden flex-col justify-between gap-32 lg:col-span-3 lg:flex">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.25, ease: EASE_OUT_EXPO }}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-serif text-6xl tracking-tight text-white">
                        <AnimatedCounter value={8.0} decimals={1} />
                      </span>
                      <span className="h-px flex-1 bg-gradient-to-r from-[#5b86ff]/70 to-transparent" />
                    </div>
                    <p className="mt-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#9aa8d0]">
                      CGPA in B.Tech IT
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.4, ease: EASE_OUT_EXPO }}
                    className="pl-10"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-serif text-6xl tracking-tight text-white">2+</span>
                      <span className="h-px flex-1 bg-gradient-to-r from-[#5b86ff]/70 to-transparent" />
                    </div>
                    <p className="mt-2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#9aa8d0]">
                      Full-Stack &amp; AI Projects
                    </p>
                  </motion.div>
                </div>

                {/* Center Iconic Blue Arch Card */}
                <div className="flex justify-center lg:col-span-6">
                  <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
                    className="arch-card-gradient relative flex w-full max-w-[370px] flex-col justify-between overflow-hidden rounded-b-[24px] rounded-t-full text-white sm:max-w-[420px]"
                  >
                    {/* Large full-bleed arch portrait */}
                    <div className="relative h-[300px] w-full overflow-hidden sm:h-[350px]">
                      <img
                        src="/profile.jpg"
                        alt="Krishna Murari Mishra"
                        className="h-full w-full object-cover object-top"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#3c6ef5] via-[#3c6ef5]/55 to-transparent"
                      />
                    </div>

                    <div className="relative -mt-6 px-7 pb-8 pt-2 sm:px-9 sm:pb-9">
                      <div className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-white/85">
                        — Co-Founder @ MehSang
                      </div>
                      <h1 className="mt-2 font-serif text-[2.15rem] font-normal leading-[1.08] tracking-[-0.02em] text-white sm:text-[2.5rem]">
                        Shipping products from idea to scale
                      </h1>
                      <p className="mt-3 text-sm leading-relaxed text-white/90">
                        Full-Stack Developer &amp; B.Tech IT student at RKGIT (AKTU) building
                        MERN, Next.js &amp; AI tools — focused on clean code and real impact.
                      </p>

                      <div className="mt-6 flex items-end justify-between gap-3 border-t border-white/20 pt-4">
                        <span className="font-serif text-lg italic leading-tight tracking-tight text-white/95 sm:text-xl">
                          Krishna Murari Mishra
                        </span>
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-white/75">
                          500+ Network · &apos;27
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Right Floating Stat (Desktop) */}
                <div className="hidden flex-col justify-center lg:col-span-3 lg:flex">
                  <motion.a
                    href={RESUME_DATA.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.32, ease: EASE_OUT_EXPO }}
                    className="group block"
                  >
                    <div className="flex items-center gap-4">
                      <span className="h-px w-10 bg-gradient-to-l from-[#5b86ff]/70 to-transparent transition-all group-hover:w-14" />
                      <span className="font-serif text-6xl tracking-tight text-white transition-colors group-hover:text-[#6c92ff]">
                        <AnimatedCounter value={200} suffix="+" />
                      </span>
                    </div>
                    <p className="mt-2 pl-14 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#9aa8d0] transition-colors group-hover:text-white">
                      DSA Problems · LeetCode ↗
                    </p>
                  </motion.a>
                </div>

                {/* Mobile & Tablet Stats Row */}
                <div className="grid grid-cols-3 gap-4 border-t border-[#1b2754] pt-7 text-center lg:hidden">
                  <div>
                    <div className="font-serif text-3xl text-white sm:text-4xl">8.0</div>
                    <div className="mt-1 font-sans text-[9px] uppercase tracking-[0.16em] text-[#9aa8d0]">
                      CGPA IT
                    </div>
                  </div>
                  <a
                    href={RESUME_DATA.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:opacity-80"
                  >
                    <div className="font-serif text-3xl text-white sm:text-4xl">200+</div>
                    <div className="mt-1 font-sans text-[9px] uppercase tracking-[0.16em] text-[#9aa8d0]">
                      LeetCode ↗
                    </div>
                  </a>
                  <div>
                    <div className="font-serif text-3xl text-white sm:text-4xl">1st</div>
                    <div className="mt-1 font-sans text-[9px] uppercase tracking-[0.16em] text-[#9aa8d0]">
                      Tech Trivia
                    </div>
                  </div>
                </div>
              </div>

              {/* Next Slide cue */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.45 }}
                className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-[0.18em] text-[#9aa8d0]"
              >
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 text-white transition hover:text-[#6c92ff]"
                >
                  <span>Next: Projects</span>
                  <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
                </a>
                <span className="h-1 w-1 rounded-full bg-[#3c6ef5]" />
                <button
                  type="button"
                  onClick={handlePrintResume}
                  className="inline-flex items-center gap-1.5 transition hover:text-white"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Resume PDF
                </button>
              </motion.div>
            </div>
          </section>

          {/* SLIDE 2 — PROJECTS */}
          <section
            id="projects"
            className="relative flex min-h-screen snap-start flex-col justify-center bg-[#050712] px-5 py-24 sm:px-8 lg:px-10"
          >
            <div className="mx-auto w-full max-w-6xl">
              <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#6c92ff]">
                    — 02 / Projects
                  </div>
                  <h2 className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-white sm:text-6xl">
                    Selected{' '}
                    <span className="italic text-[#6c92ff]">builds.</span>
                  </h2>
                </div>
                <p className="font-mono text-[11px] text-[#8ba0d6]">
                  Interactive previews — switch roles or prompts
                </p>
              </div>

              <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
                {RESUME_DATA.projects.map((project, index) => (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.65, delay: index * 0.1, ease: EASE_OUT_EXPO }}
                    className="group flex flex-col rounded-2xl border border-[#19244f] bg-[#080d22]/85 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#3c6ef5]/60 hover:shadow-[0_24px_60px_-25px_rgba(60,110,245,0.4)] sm:p-6"
                  >
                    <ProjectArtwork type={project.visualType} />

                    <div className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#7fcad6]">
                      0{index + 1} · {project.category}
                    </div>
                    <h3 className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="font-serif text-base italic text-[#9fb2e8]">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#b9c6e8]">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#233269] bg-[#0d1536] px-2.5 py-0.5 font-mono text-[11px] text-[#cfd9f7]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-6">
                      <div className="flex flex-wrap items-center gap-4 border-t border-[#19244f] pt-5">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-full bg-[#6c92ff] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#527cff]"
                        >
                          Case Study
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#dce5ff] transition hover:text-[#6c92ff]"
                          >
                            Live Demo
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <a
                            href={project.repoUrl || RESUME_DATA.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9fb2e8] transition hover:text-white"
                          >
                            <Github className="h-3.5 w-3.5" />
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>

              <div className="mt-10 flex justify-center">
                <a
                  href="#stack"
                  className="group inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-[#9aa8d0] transition hover:text-white"
                >
                  <span>Next: Tech Stack</span>
                  <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
                </a>
              </div>
            </div>
          </section>

          {/* SLIDE 3 — TECH STACK (CREAM CONTRAST BUBBLES) */}
          <StackBubbles />

          {/* SLIDE 4 — EXPERIENCE, EDUCATION & RECOGNITION */}
          <section
            id="experience"
            className="relative flex min-h-screen snap-start flex-col justify-center bg-[#050712] px-5 py-24 sm:px-8 lg:px-10"
          >
            <div className="mx-auto w-full max-w-6xl">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#6c92ff]">
                    — 04 / Experience
                  </div>
                  <h2 className="mt-4 font-serif text-4xl leading-tight text-white sm:text-5xl">
                    Where I&apos;ve{' '}
                    <span className="italic text-[#6c92ff]">learned.</span>
                  </h2>
                  <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#9fb2e8]">
                    Practical LLM post-training exposure alongside a strong computer science
                    foundation and active college leadership.
                  </p>
                </div>

                <div className="space-y-5 lg:col-span-8">
                  {RESUME_DATA.experience.map((exp) => (
                    <div
                      key={exp.company}
                      className="rounded-2xl border border-[#19244f] bg-[#080d22]/75 p-6 transition-colors hover:border-[#3c6ef5]/50"
                    >
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                        <div className="flex items-start gap-3">
                          <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3c6ef5]/15 text-[#7fcad6]">
                            <Briefcase className="h-4 w-4" />
                          </span>
                          <div>
                            <h3 className="font-serif text-2xl text-white">{exp.role}</h3>
                            <p className="font-serif text-base italic text-[#6c92ff]">
                              {exp.company} · {exp.type}
                            </p>
                          </div>
                        </div>
                        <span className="w-fit rounded-full border border-[#24346c] px-3 py-1 font-mono text-[11px] text-[#9fb2e8]">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#c6d1ef] sm:pl-12">
                        {exp.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}

                  {RESUME_DATA.education.map((edu) => (
                    <div
                      key={edu.institution}
                      className="rounded-2xl border border-[#19244f] bg-[#080d22]/75 p-6 transition-colors hover:border-[#3c6ef5]/50"
                    >
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                        <div className="flex items-start gap-3">
                          <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3c6ef5]/15 text-[#7fcad6]">
                            <GraduationCap className="h-4 w-4" />
                          </span>
                          <div>
                            <h3 className="font-serif text-2xl text-white">{edu.institution}</h3>
                            <p className="font-serif text-base italic text-[#9fb2e8]">
                              {edu.degree}
                            </p>
                            <p className="mt-0.5 font-mono text-[11px] text-[#7fcad6]">
                              {edu.affiliation}
                            </p>
                          </div>
                        </div>
                        <span className="w-fit rounded-full border border-[#24346c] px-3 py-1 font-mono text-[11px] text-[#9fb2e8]">
                          {edu.period}
                        </span>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm sm:pl-12">
                        <span className="rounded-full bg-[#6c92ff]/15 px-3 py-1 font-mono text-xs font-medium text-[#7fcad6]">
                          {edu.score}
                        </span>
                        <span className="text-xs text-[#8ba0d6]">{edu.location}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-[#19244f] bg-[#080d22]/75 p-6">
                  <div className="mb-4 flex items-center gap-2.5 text-[#6c92ff]">
                    <Trophy className="h-4 w-4" />
                    <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em]">
                      Achievements
                    </span>
                  </div>
                  <div className="divide-y divide-[#18234a]">
                    {RESUME_DATA.achievements.map((item) => (
                      <div key={item.title} className="py-3.5 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-serif text-lg text-white">{item.title}</h4>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#3c6ef5]/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#9fb2e8]">
                            <Award className="h-2.5 w-2.5" />
                            {item.badge}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-[#9fb2e8]">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#19244f] bg-[#080d22]/75 p-6">
                  <div className="mb-4 flex items-center gap-2.5 text-[#6c92ff]">
                    <Users className="h-4 w-4" />
                    <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em]">
                      Leadership &amp; Responsibilities
                    </span>
                  </div>
                  <div className="divide-y divide-[#18234a]">
                    {RESUME_DATA.leadership.map((item) => (
                      <div key={item.role + item.org} className="py-3.5 first:pt-0 last:pb-0">
                        <h4 className="font-serif text-lg text-white">{item.role}</h4>
                        <p className="font-mono text-[11px] text-[#7fcad6]">{item.org}</p>
                        <p className="mt-1 text-sm text-[#9fb2e8]">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SLIDE 5 — CONTACT (GLOWING HORIZON CLOSER) */}
          <footer
            id="contact"
            className="relative flex min-h-screen snap-start flex-col items-center justify-center overflow-hidden bg-[#050712] px-5 pb-12 pt-24 text-center sm:px-8"
          >
            <div
              aria-hidden="true"
              className="footer-horizon-glow pointer-events-none absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[55%] left-1/2 h-[85%] w-[135%] -translate-x-1/2 rounded-[100%] border-t border-[#4b76ff]/25 bg-gradient-to-b from-[#0b1335]/45 to-transparent"
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
              className="relative z-10 flex flex-col items-center"
            >
              <div className="mb-4 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#6c92ff]">
                — 05 / Contact
              </div>
              <h2 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.025em] text-white sm:text-6xl lg:text-[4.6rem]">
                Building something great?
                <br />
                Let&apos;s ship it{' '}
                <span className="italic text-[#6c92ff]">together.</span>
              </h2>

              <motion.button
                type="button"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setContactModalOpen(true)}
                className="mt-10 rounded-full bg-[#6c92ff] px-9 py-3.5 text-sm font-semibold text-white shadow-[0_14px_40px_-10px_rgba(108,146,255,0.65)] transition hover:bg-[#567dff]"
              >
                Say hello
              </motion.button>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#9aa8d0]">
                <a
                  href={RESUME_DATA.github}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  GitHub
                </a>
                <a
                  href={RESUME_DATA.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  LeetCode
                </a>
                <a
                  href={RESUME_DATA.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  LinkedIn ({RESUME_DATA.linkedinConnections})
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="transition hover:text-white"
                >
                  Email
                </button>
                <button
                  type="button"
                  onClick={handlePrintResume}
                  className="transition hover:text-white"
                >
                  Resume PDF
                </button>
              </div>
              <p className="mt-6 font-mono text-[11px] tracking-wider text-[#7383b2]">
                Open to Software Engineer roles · {RESUME_DATA.openToLocations}
              </p>
            </motion.div>

            <div className="relative z-10 mt-28 text-xs text-[#7383b2]">
              © {new Date().getFullYear()} {RESUME_DATA.name}. Built with React.
            </div>
          </footer>
        </main>

        {/* Floating Toast */}
        <AnimatePresence>
          {toast ? (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#2c4084] bg-[#0b1233]/95 px-4 py-2 text-xs font-medium text-white shadow-2xl backdrop-blur-md"
            >
              <Check className="h-3.5 w-3.5 text-[#7fcad6]" />
              <span>{toast}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Contact Modal */}
      <AnimatePresence>
        {contactModalOpen ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Say hello"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setContactModalOpen(false)}
              className="absolute inset-0 bg-[#03050d]/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="relative z-10 w-full max-w-md rounded-3xl border border-[#233269] bg-[#090f28] p-6 text-white shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setContactModalOpen(false)}
                aria-label="Close contact dialog"
                className="absolute right-5 top-5 rounded-full border border-[#24346c] p-1.5 text-[#9fb2e8] transition hover:border-[#6c92ff] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#6c92ff]">
                — Say hello
              </div>
              <h3 className="mt-2 font-serif text-3xl text-white">
                Start a <span className="italic text-[#6c92ff]">conversation.</span>
              </h3>

              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#24346c] bg-[#0f1738] px-3 py-1.5 text-[#dce5ff] transition hover:border-[#6c92ff]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#7fcad6]" />
                  {RESUME_DATA.email}
                  <Copy className="h-3 w-3 opacity-70" />
                </button>
                <a
                  href={RESUME_DATA.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#24346c] bg-[#0f1738] px-3 py-1.5 text-[#dce5ff] transition hover:border-[#6c92ff]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#7fcad6]" />
                  {RESUME_DATA.phone}
                </a>
              </div>

              <form onSubmit={handleContactSubmit} className="mt-5 space-y-3.5">
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#233269] bg-[#050814] px-4 py-2.5 text-sm text-white placeholder-[#6b7db3] outline-none transition focus:border-[#6c92ff]"
                />
                <input
                  type="email"
                  value={contactSender}
                  onChange={(e) => setContactSender(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[#233269] bg-[#050814] px-4 py-2.5 text-sm text-white placeholder-[#6b7db3] outline-none transition focus:border-[#6c92ff]"
                />
                <textarea
                  rows={3}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Tell me about the role or idea..."
                  className="w-full resize-none rounded-xl border border-[#233269] bg-[#050814] px-4 py-2.5 text-sm text-white placeholder-[#6b7db3] outline-none transition focus:border-[#6c92ff]"
                />
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6c92ff] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#527cff]"
                >
                  <Send className="h-4 w-4" />
                  Send Email
                </button>
              </form>

              <div className="mt-5 flex items-center justify-center gap-5 border-t border-[#1c2854] pt-4 text-xs text-[#9fb2e8]">
                <a
                  href={RESUME_DATA.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={RESUME_DATA.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Case Study Slide-Over Drawer */}
      <ProjectDrawer
        project={selectedProject}
        githubFallback={RESUME_DATA.github}
        onClose={() => setSelectedProject(null)}
      />

      {/* Print-only Single-Page ATS Resume */}
      <PrintResume />
    </MotionConfig>
  );
}
