import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useSpring,
} from 'framer-motion';
import { cn } from '../../lib/utils';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Thin glowing reading-progress rail pinned to the top viewport edge. */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 shadow-[0_0_12px_rgba(45,212,191,0.65)]"
      style={{ scaleX }}
    />
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** Smooth scroll-triggered entrance animation. */
export function RevealBlock({ children, className, delay = 0, y = 22 }: RevealBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionIconProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'pop' | 'tilt' | 'bounce' | 'spin' | 'float';
}

/** Animated Lucide icon wrapper with tactile spring physics on hover. */
export function MotionIcon({ children, className, variant = 'pop' }: MotionIconProps) {
  const hoverMap = {
    pop: { scale: 1.18, y: -1 },
    tilt: { scale: 1.15, rotate: -10 },
    bounce: { y: -4, scale: 1.1 },
    spin: { rotate: 180, scale: 1.1 },
    float: { y: -3, rotate: 6, scale: 1.1 },
  };

  return (
    <motion.span
      className={cn('inline-flex items-center justify-center', className)}
      whileHover={hoverMap[variant]}
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
    >
      {children}
    </motion.span>
  );
}

/** Kinetic masked word-by-word headline entrance. */
export function KineticHeadline({ text, className }: { text: string; className?: string }) {
  const words = text.split(' ');
  return (
    <h1 className={cn('flex flex-wrap gap-x-[0.26em] gap-y-1', className)}>
      {words.map((word, index) => (
        <span key={word + index} className="inline-block overflow-hidden pb-1">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.72,
              delay: 0.08 + index * 0.09,
              ease: EASE_OUT_EXPO,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

/** Smoothly rotating role descriptor powered by AnimatePresence. */
export function RoleRotator({ roles, className }: { roles: string[]; className?: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [roles.length]);

  return (
    <div className={cn('relative inline-flex h-8 items-center overflow-hidden', className)}>
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ y: 20, opacity: 0, filter: 'blur(4px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: -20, opacity: 0, filter: 'blur(4px)' }}
          transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
          className="inline-block bg-gradient-to-r from-teal-600 via-emerald-500 to-cyan-500 bg-clip-text font-semibold text-transparent dark:from-teal-300 dark:via-emerald-300 dark:to-cyan-300"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

/** Viewport-triggered animated numeric counter (e.g., 200+ or 8.0). */
export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = '',
  className,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(value * eased);
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
}

/** Smooth infinite horizontal marquee that pauses cleanly on hover. */
export function TechMarquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-container relative overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="marquee-track flex w-max gap-3">
        {doubled.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex shrink-0 items-center gap-2 rounded-full border border-zinc-200/80 bg-white/80 px-4 py-1.5 font-mono text-xs font-medium text-zinc-700 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500/50 hover:text-teal-600 hover:shadow-md hover:shadow-teal-500/10 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-teal-400/50 dark:hover:text-teal-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-teal-500 dark:bg-teal-400" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
