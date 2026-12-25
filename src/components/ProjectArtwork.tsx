import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarCheck,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import { cn } from '../lib/utils';

interface ProjectArtworkProps {
  type: 'mehsang' | 'interview';
  className?: string;
}

const INTERVIEW_PROMPTS = [
  {
    q: '“How would you design JWT refresh rotation for a REST API?”',
    tag: 'Backend · Auth',
    bars: [38, 54, 48, 72, 92],
  },
  {
    q: '“Explain how MongoDB indexing lowers booking query latency.”',
    tag: 'Database · Scaling',
    bars: [44, 60, 68, 80, 96],
  },
  {
    q: '“How do you prevent extra re-renders in a React dashboard?”',
    tag: 'Frontend · React',
    bars: [32, 48, 62, 78, 88],
  },
];

export function ProjectArtwork({ type, className }: ProjectArtworkProps) {
  const [mehsangRole, setMehsangRole] = useState<'customer' | 'admin'>('customer');
  const [promptIndex, setPromptIndex] = useState(0);

  if (type === 'mehsang') {
    return (
      <div
        className={cn(
          'relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#1d2a5c] bg-[#070b1c] p-4 sm:p-5',
          className,
        )}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#6c92ff]/55 to-transparent" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#3c6ef5]/20 blur-2xl" />

        <div className="relative flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] text-[#8ba0d6]">mehsang.app</span>
          <div className="flex rounded-full border border-[#24346c] bg-[#050814] p-0.5">
            {(['customer', 'admin'] as const).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setMehsangRole(role)}
                className={cn(
                  'rounded-full px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider transition',
                  mehsangRole === role
                    ? 'bg-[#6c92ff] font-semibold text-[#050712]'
                    : 'text-[#8ba0d6] hover:text-white',
                )}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <div className="relative my-auto pt-3">
          <AnimatePresence mode="wait">
            {mehsangRole === 'customer' ? (
              <motion.div
                key="customer"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-12 gap-2.5"
              >
                <div className="col-span-7 rounded-lg border border-[#1d2a5c] bg-[#0d1430]/80 p-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#3c6ef5] to-[#7fcad6] text-xs font-bold text-white">
                      M
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-[11px] font-medium text-white">
                        Mehndi Service Booking
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-[#9fb2e8]">
                        <ShieldCheck className="h-3 w-3 shrink-0 text-[#7fcad6]" />
                        Verified
                      </div>
                    </div>
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    <div className="flex items-center justify-between rounded bg-[#070b1c] px-2 py-1 text-[10px]">
                      <span className="text-[#dce5ff]">Bridal</span>
                      <span className="font-mono text-[#7fcad6]">Available</span>
                    </div>
                    <div className="flex items-center justify-between rounded bg-[#070b1c] px-2 py-1 text-[10px]">
                      <span className="text-[#dce5ff]">Festival</span>
                      <span className="font-mono text-[#8ba0d6]">Live slot</span>
                    </div>
                  </div>
                </div>

                <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[#1d2a5c] bg-[#0d1430]/80 p-2.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-medium text-white">
                    <CalendarCheck className="h-3 w-3 text-[#6c92ff]" />
                    Schedule
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1a254f]">
                      <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#3c6ef5] to-[#7fcad6]" />
                    </div>
                    <div className="font-mono text-[9px] text-[#8ba0d6]">Customer view</div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="admin"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-12 gap-2.5"
              >
                <div className="col-span-7 rounded-lg border border-[#1d2a5c] bg-[#0d1430]/80 p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-medium text-white">
                    <UserCheck className="h-3.5 w-3.5 text-[#7fcad6]" />
                    Admin Dashboard
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    <div className="flex items-center justify-between rounded bg-[#070b1c] px-2 py-1 text-[10px]">
                      <span className="text-[#dce5ff]">Service Listings</span>
                      <span className="font-mono text-[#7fcad6]">Active</span>
                    </div>
                    <div className="flex items-center justify-between rounded bg-[#070b1c] px-2 py-1 text-[10px]">
                      <span className="text-[#dce5ff]">Bookings</span>
                      <span className="font-mono text-[#9fb2e8]">Synced</span>
                    </div>
                  </div>
                </div>

                <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[#1d2a5c] bg-[#0d1430]/80 p-2.5">
                  <div className="text-[10px] font-medium text-white">Auth Guard</div>
                  <div>
                    <div className="font-mono text-[10px] text-[#7fcad6]">JWT Secured</div>
                    <div className="mt-0.5 font-mono text-[9px] text-[#8ba0d6]">Admin view</div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative mt-3 flex items-center justify-between border-t border-[#1a254f] pt-2.5 font-mono text-[10px] text-[#7d91c7]">
          <span>Next.js · Node · MongoDB</span>
          <span>Toggle role ↑</span>
        </div>
      </div>
    );
  }

  const currentPrompt = INTERVIEW_PROMPTS[promptIndex];

  return (
    <div
      className={cn(
        'relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#1d2a5c] bg-[#070b1c] p-4 sm:p-5',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7fcad6]/55 to-transparent" />
      <div className="pointer-events-none absolute -left-12 -bottom-12 h-36 w-36 rounded-full bg-[#3c6ef5]/20 blur-2xl" />

      <div className="relative flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] text-[#8ba0d6]">interview-ai</span>
        <button
          type="button"
          onClick={() => setPromptIndex((prev) => (prev + 1) % INTERVIEW_PROMPTS.length)}
          className="inline-flex items-center gap-1 rounded-full border border-[#2c4084] bg-[#0f193b] px-2.5 py-0.5 font-mono text-[9px] text-[#dce5ff] transition hover:border-[#6c92ff] hover:bg-[#3c6ef5] hover:text-white"
        >
          <RefreshCw className="h-2.5 w-2.5" />
          Next Prompt
        </button>
      </div>

      <div className="relative my-auto grid grid-cols-12 gap-2.5 pt-3">
        <div className="col-span-7 rounded-lg border border-[#1d2a5c] bg-[#0d1430]/80 p-3">
          <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#9fb2e8]">
            <Sparkles className="h-3 w-3 text-[#7fcad6]" />
            <span>{currentPrompt.tag}</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={promptIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-2 text-[11px] leading-snug text-white"
            >
              {currentPrompt.q}
            </motion.p>
          </AnimatePresence>
          <div className="mt-2.5 inline-flex items-center gap-1 rounded-full border border-[#7fcad6]/30 bg-[#7fcad6]/10 px-2 py-0.5 text-[9px] font-medium text-[#7fcad6]">
            <CheckCircle2 className="h-2.5 w-2.5" />
            Feedback ready
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[#1d2a5c] bg-[#0d1430]/80 p-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium text-white">Progress</span>
            <TrendingUp className="h-3 w-3 text-[#7fcad6]" />
          </div>

          <div className="my-2 flex h-14 items-end gap-1.5">
            {currentPrompt.bars.map((h, idx) => (
              <motion.div
                key={idx}
                className={cn(
                  'flex-1 rounded-t-[2px]',
                  idx >= 3
                    ? 'bg-gradient-to-t from-[#3c6ef5] to-[#7fcad6]'
                    : 'bg-[#2a3b75]',
                )}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: 'easeOut' }}
              />
            ))}
          </div>

          <span className="font-mono text-[9px] text-[#8ba0d6]">
            Prompt {promptIndex + 1}/{INTERVIEW_PROMPTS.length}
          </span>
        </div>
      </div>

      <div className="relative mt-3 flex items-center justify-between border-t border-[#1a254f] pt-2.5 font-mono text-[10px] text-[#7d91c7]">
        <span>React · Node.js</span>
        <span>Generative AI APIs</span>
      </div>
    </div>
  );
}
