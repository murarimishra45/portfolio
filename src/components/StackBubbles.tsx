import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../lib/utils';

interface BubbleItem {
  label: string;
  size: 'xl' | 'lg' | 'md' | 'sm';
  tone: 'navy' | 'periwinkle' | 'white';
  usage: string;
  category: string;
}

const STACK_BUBBLES: BubbleItem[] = [
  {
    label: 'React.js',
    size: 'xl',
    tone: 'navy',
    category: 'Frontend',
    usage: 'Core UI library powering Mehsang and AI Interview Assistant.',
  },
  {
    label: 'Node.js',
    size: 'md',
    tone: 'periwinkle',
    category: 'Backend',
    usage: 'Server-side JavaScript runtime handling APIs and AI integrations.',
  },
  {
    label: 'Express.js',
    size: 'md',
    tone: 'white',
    category: 'Backend',
    usage: 'REST API routing, authentication middleware, and booking endpoints.',
  },
  {
    label: 'C++',
    size: 'sm',
    tone: 'white',
    category: 'Language',
    usage: 'Primary language for 200+ DSA problems on LeetCode & GeeksforGeeks.',
  },
  {
    label: 'MongoDB',
    size: 'xl',
    tone: 'navy',
    category: 'Database',
    usage: 'Stores mehndi service listings, bookings, and availability schedules in Mehsang.',
  },
  {
    label: 'Next.js',
    size: 'md',
    tone: 'periwinkle',
    category: 'Frontend',
    usage: 'Builds responsive full-stack pages and dashboards for Mehsang.',
  },
  {
    label: 'JavaScript',
    size: 'xl',
    tone: 'white',
    category: 'Language',
    usage: 'End-to-end language across frontend components and Node.js APIs.',
  },
  {
    label: 'Tailwind CSS',
    size: 'lg',
    tone: 'navy',
    category: 'Frontend',
    usage: 'Fast, responsive styling system used across full-stack projects.',
  },
  {
    label: 'REST APIs',
    size: 'lg',
    tone: 'periwinkle',
    category: 'Backend',
    usage: 'Structured API design connecting clients, databases, and GenAI services.',
  },
  {
    label: 'JWT',
    size: 'sm',
    tone: 'white',
    category: 'Security',
    usage: 'Secure token auth powering separate customer & admin dashboards.',
  },
  {
    label: 'MySQL',
    size: 'md',
    tone: 'navy',
    category: 'Database',
    usage: 'Relational schema design and structured SQL querying.',
  },
  {
    label: 'Cloudinary',
    size: 'md',
    tone: 'periwinkle',
    category: 'Tools',
    usage: 'Optimized cloud image storage and CDN delivery in Mehsang.',
  },
  {
    label: 'SQL',
    size: 'sm',
    tone: 'white',
    category: 'Language',
    usage: 'Data querying, joins, and database fundamentals.',
  },
  {
    label: 'Git',
    size: 'sm',
    tone: 'white',
    category: 'Tools',
    usage: 'Version control across solo builds and team hackathons.',
  },
  {
    label: 'Postman',
    size: 'md',
    tone: 'periwinkle',
    category: 'Tools',
    usage: 'API endpoint testing, auth header checks, and debugging.',
  },
  {
    label: 'GitHub',
    size: 'md',
    tone: 'navy',
    category: 'Tools',
    usage: 'Open-source hosting and team collaboration (murarimishra45).',
  },
];

const SIZE_CLASSES: Record<BubbleItem['size'], string> = {
  xl: 'h-32 w-32 sm:h-40 sm:w-40 text-sm sm:text-base',
  lg: 'h-28 w-28 sm:h-34 sm:w-34 text-xs sm:text-sm',
  md: 'h-24 w-24 sm:h-28 sm:w-28 text-xs sm:text-sm',
  sm: 'h-20 w-20 sm:h-24 sm:w-24 text-xs',
};

const TONE_CLASSES: Record<BubbleItem['tone'], string> = {
  navy: 'bg-[#0b1233] text-[#f5f7fc] shadow-[0_18px_40px_-18px_rgba(11,18,51,0.55)]',
  periwinkle: 'bg-[#bcc9fb] text-[#0b1233] shadow-[0_18px_38px_-18px_rgba(60,110,245,0.45)]',
  white:
    'bg-white text-[#0b1233] border border-[#e3dfd4] shadow-[0_16px_36px_-20px_rgba(11,18,51,0.22)]',
};

export function StackBubbles() {
  const [selected, setSelected] = useState<BubbleItem | null>(null);

  return (
    <section
      id="stack"
      className="relative flex min-h-screen snap-start flex-col justify-center overflow-hidden bg-[#f5f3ec] py-24 text-[#0b1233] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Heading matching the editorial cream band */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#45568d]">
              — Stack
            </div>
            <h2 className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.025em] text-[#0b1233] sm:text-6xl lg:text-[4.5rem]">
              Tools I build{' '}
              <span className="italic text-[#3c6ef5]">with every day.</span>
            </h2>
          </div>

          <p className="max-w-xs text-xs leading-relaxed text-[#4f5878] sm:text-right sm:text-sm">
            Drag any bubble to play — or click one to see where I use it.
          </p>
        </div>

        {/* Interactive draggable bubble cloud */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 sm:mt-16 sm:justify-start sm:gap-5 lg:gap-6">
          {STACK_BUBBLES.map((item, idx) => {
            const isSelected = selected?.label === item.label;
            return (
              <motion.button
                key={item.label}
                type="button"
                drag
                dragSnapToOrigin
                dragElastic={0.4}
                dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
                initial={{ opacity: 0, scale: 0.75, y: 18 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                animate={{
                  y: [0, idx % 2 === 0 ? -5 : 5, 0],
                }}
                transition={{
                  opacity: { duration: 0.45, delay: idx * 0.03 },
                  scale: { duration: 0.45, delay: idx * 0.03 },
                  y: {
                    duration: 3.4 + (idx % 4) * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
                whileHover={{ scale: 1.1, zIndex: 20 }}
                whileTap={{ scale: 0.96, cursor: 'grabbing' }}
                onClick={() => setSelected((prev) => (prev?.label === item.label ? null : item))}
                className={cn(
                  'relative flex cursor-grab select-none items-center justify-center rounded-full px-3 text-center font-sans font-semibold leading-tight transition-shadow duration-200',
                  SIZE_CLASSES[item.size],
                  TONE_CLASSES[item.tone],
                  isSelected && 'ring-4 ring-[#3c6ef5] ring-offset-2 ring-offset-[#f5f3ec]',
                )}
              >
                <span>{item.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Selected bubble insight pill */}
        <AnimatePresence>
          {selected ? (
            <motion.div
              key={selected.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d9d5c8] bg-white px-5 py-4 shadow-lg shadow-[#0b1233]/5"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#0b1233] px-3 py-1 text-xs font-semibold text-white">
                  {selected.label}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#3c6ef5]">
                  {selected.category}
                </span>
                <span className="text-sm text-[#323b5c]">{selected.usage}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close skill note"
                className="rounded-full p-1.5 text-[#5b6588] transition hover:bg-[#f0eee6] hover:text-[#0b1233]"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
