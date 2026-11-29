import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MoveDown, Sparkles } from 'lucide-react';

const notes = [
  'Your laugh is still my favourite sound.',
  'You make even the simplest days feel golden.',
  'You will always have a home in my heart.',
  'I’m proud of the way you keep being you.',
  'If I had to choose again, I’d still choose you.',
];

export default function PagePullNotes() {
  const [openNote, setOpenNote] = useState(null);

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="relative z-10 min-h-full flex flex-col items-center px-4 py-7 sm:px-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Sparkles size={17} className="mb-1 text-[#b8874b]" />
        <h2
          className="text-center text-2xl sm:text-3xl"
          style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--deep-wine)' }}
        >
          Little notes for Gigi
        </h2>
        <p
          className="mb-5 mt-1 text-center text-sm"
          style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
        >
          pull one whenever you need a reminder ♡
        </p>

        <div className="w-full max-w-sm space-y-2">
          {notes.map((note, index) => {
            const isOpen = openNote === index;
            return (
              <motion.div
                key={note}
                layout
                className="paper-texture overflow-hidden"
                style={{
                  background: isOpen ? '#fffaf1' : '#e8d2b5',
                  border: '1px solid rgba(112,82,60,.2)',
                  boxShadow: '0 3px 8px rgba(60,48,45,.1)',
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenNote(isOpen ? null : index)}
                  className="flex w-full items-center gap-3 px-3 py-3 text-left"
                  style={{ border: 0, background: 'transparent', color: '#50443c' }}
                >
                  <span
                    className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full"
                    style={{ background: '#fffaf1', color: '#b64c5d' }}
                  >
                    <Heart size={14} fill="currentColor" />
                  </span>
                  <span className="flex-1 text-sm" style={{ fontFamily: 'var(--font-handwritten)' }}>
                    A tiny reminder #{index + 1}
                  </span>
                  <MoveDown
                    size={15}
                    className="transition-transform"
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'none' }}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-4 pb-4 pl-14 text-lg leading-snug"
                      style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--deep-wine)' }}
                    >
                      {note}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <p
          className="mt-5 text-center text-base"
          style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
        >
          all my love, always — Shikhu ♡
        </p>
      </motion.div>
    </div>
  );
}
