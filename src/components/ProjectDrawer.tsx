import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/resume';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  githubFallback: string;
  onClose: () => void;
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProjectDrawer({ project, githubFallback, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#03050d]/80 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: EASE }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[#1d2a5c] bg-[#070b1a] text-[#f4f6fb] shadow-2xl"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#1d2a5c] bg-[#070b1a]/92 px-5 py-4 backdrop-blur-md sm:px-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7fcad6]">
                {project.category}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#24346c] text-[#9fb2e8] transition hover:border-[#6c92ff] hover:bg-[#3c6ef5] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 px-5 py-7 sm:px-7 sm:py-8">
              <h3
                id="drawer-project-title"
                className="font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 font-serif text-lg italic text-[#6c92ff]">{project.subtitle}</p>

              <div className="mt-6">
                <ProjectArtwork type={project.visualType} />
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[#1d2a5c] bg-[#0d1430]/70 p-3"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#8ba0d6]">
                      {metric.label}
                    </div>
                    <div className="mt-1 text-xs font-medium text-white sm:text-sm">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#c6d1ef]">{project.summary}</p>

              <div className="mt-6">
                <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8ba0d6]">
                  Key Highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#dce5ff]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7fcad6]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8ba0d6]">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#24346c] bg-[#0d1430] px-3 py-1 font-mono text-xs text-[#dce5ff]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 flex flex-wrap items-center gap-3 border-t border-[#1d2a5c] bg-[#070b1a]/95 px-5 py-4 backdrop-blur-md sm:px-7">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#6c92ff] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#527cff]"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : null}

              <a
                href={project.repoUrl || githubFallback}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#2c4084] bg-[#0d1430] px-5 py-2 text-xs font-semibold text-white transition hover:border-[#6c92ff]"
              >
                <Github className="h-3.5 w-3.5" />
                {project.repoUrl ? 'View Source' : 'GitHub Profile'}
              </a>

              <button
                type="button"
                onClick={onClose}
                className="ml-auto text-xs font-medium text-[#8ba0d6] transition hover:text-white"
              >
                Close
              </button>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
