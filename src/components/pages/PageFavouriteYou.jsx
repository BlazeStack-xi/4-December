import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Heart, X } from 'lucide-react';
import { favouriteThings } from '../../data/messages';

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};

const popIn = {
  hidden: { opacity: 0, scale: 0.8, y: 15 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 20 },
  },
};

const noteColors = [
  '#FFF9E3', '#FFE8E8', '#E8F4E8', '#E8EAF4', '#FFF0E0',
  '#F0E8FF', '#FFF5E6', '#E8F0F4', '#FFEBE8', '#F4F0E8',
];

export default function PageFavouriteYou() {
  const [selectedNote, setSelectedNote] = useState(null);

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="min-h-full px-4 py-10 sm:px-8 sm:py-14 relative"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* Header */}
        <motion.div className="text-center mb-6" variants={popIn}>
          <p
            className="text-xs tracking-[0.2em] uppercase mb-1 font-medium text-[var(--soft-brown)]"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            Chapter Six
          </p>
          <h2
            className="text-2xl sm:text-3xl mb-1.5"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
          >
            Things I Adore About You
          </h2>
          <p
            className="text-sm"
            style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
          >
            A few of the million reasons why I fell for you • Tap a note to read ♡
          </p>
        </motion.div>

        {/* Notes grid */}
        <div className="flex flex-wrap gap-3 justify-center max-w-md mx-auto">
          {favouriteThings.map((thing, i) => (
            <motion.button
              key={thing.id}
              className="paper-texture cursor-pointer text-left"
              variants={popIn}
              onClick={() => setSelectedNote(thing)}
              whileHover={{ scale: 1.05, rotate: 0, y: -4 }}
              whileTap={{ scale: 0.98 }}
              style={{
                background: noteColors[i % noteColors.length],
                border: 'none',
                width: i % 3 === 0 ? '45%' : '42%',
                padding: '14px 12px',
                boxShadow: '2px 3px 8px rgba(0,0,0,0.08)',
                transform: `rotate(${[-2.2, 1.8, -1.2, 2.4, -1.8, 1.2, -2.5, 2, -1.5, 1.5][i]}deg)`,
              }}
            >
              <Heart size={12} className="text-[var(--dusty-rose)] mb-1" fill="currentColor" />
              <p
                style={{
                  fontFamily: 'var(--font-handwritten)',
                  color: 'var(--dark-ink)',
                  fontSize: '0.95rem',
                  lineHeight: 1.4,
                }}
              >
                {thing.text}
              </p>
            </motion.button>
          ))}
        </div>

        {/* Note detail modal */}
        <AnimatePresence>
          {selectedNote && (
            <motion.div
              className="fixed inset-0 z-[999] flex items-center justify-center p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setSelectedNote(null)} />
              <motion.div
                className="relative z-10 max-w-xs w-full p-6 rounded-lg"
                style={{
                  background: 'var(--warm-cream)',
                  boxShadow: '0 20px 60px rgba(60, 48, 45, 0.3)',
                  border: '1px solid rgba(139, 117, 103, 0.1)',
                }}
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 20 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              >
                <button
                  onClick={() => setSelectedNote(null)}
                  className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[var(--paper-beige)] flex items-center justify-center cursor-pointer"
                  style={{ border: 'none' }}
                >
                  <X size={12} className="text-[var(--soft-brown)]" />
                </button>

                <Heart size={20} className="text-[var(--dusty-rose)] mb-3" fill="currentColor" />

                <h3
                  className="text-xl mb-3"
                  style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
                >
                  {selectedNote.text}
                </h3>

                <p
                  className="leading-relaxed"
                  style={{
                    fontFamily: 'var(--font-handwritten)',
                    color: 'var(--dark-ink)',
                    fontSize: '1.05rem',
                    lineHeight: 1.7,
                  }}
                >
                  {selectedNote.detail}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
