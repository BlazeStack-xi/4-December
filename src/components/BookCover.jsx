import { AnimatePresence, motion } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { ArrowUpRight, Heart, Sparkles } from 'lucide-react';
import { coverMessages } from '../data/messages';

const IndianRangoliScene = lazy(() => import('./IndianRangoliScene'));

const stars = [
  [8, 18, 3], [14, 74, 2], [21, 38, 2], [29, 11, 2], [36, 88, 3],
  [43, 25, 2], [55, 8, 3], [61, 83, 2], [70, 19, 2], [78, 66, 3],
  [86, 31, 2], [91, 82, 2], [95, 12, 3], [18, 91, 2], [82, 92, 2],
];

export default function BookCover({ onOpen, isOpen }) {
  return (
    <AnimatePresence mode="wait">
      {!isOpen && (
        <motion.section
          className="new-cover-stage"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08, filter: 'blur(12px)' }}
          transition={{ duration: 0.8 }}
        >
          <div className="cover-grain" />
          <div className="cover-aura" />
          <Suspense fallback={null}>
            <IndianRangoliScene />
          </Suspense>

          {stars.map(([left, top, size], i) => (
            <motion.span
              key={i}
              className="cover-star"
              style={{ left: `${left}%`, top: `${top}%`, width: size, height: size }}
              animate={{ opacity: [0.15, 0.9, 0.15], scale: [0.7, 1.35, 0.7] }}
              transition={{ duration: 2.8 + (i % 5), repeat: Infinity, delay: i * 0.12 }}
            />
          ))}

          <motion.div
            className="cover-eyebrow"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            <span>4 — 12</span>
            <i />
            <span>Hamari kahaani</span>
          </motion.div>

          <motion.div
            className="new-book-wrap"
            initial={{ opacity: 0, y: 42, rotateX: 8, rotateZ: -1.5 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, rotateZ: 0 }}
            transition={{ duration: 1.25, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.button
              className="new-book"
              onClick={onOpen}
              aria-label="Open our scrapbook"
              whileHover={{ y: -10, rotateY: -4, rotateX: 2, scale: 1.015 }}
              whileTap={{ scale: 0.985, rotateY: -8 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
            >
              <div className="book-edge-pages" />
              <div className="book-spine">
                <span>4 • 12</span>
                <div className="spine-stitched" />
                <span className="spine-year">25—26</span>
              </div>

              <div className="book-front">
                <div className="cover-frame outer" />
                <div className="cover-frame inner" />
                <div className="cover-arch">
                  <motion.div
                    className="cover-heart"
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity }}
                  >
                    <Heart size={29} fill="currentColor" strokeWidth={1.2} />
                  </motion.div>
                </div>

                <motion.div
                  className="cover-copy"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.65, duration: 0.8 }}
                >
                  <div className="cover-kicker">
                    <Sparkles size={12} />
                    <span>{coverMessages.anniversaryTag}</span>
                    <Sparkles size={12} />
                  </div>
                  <h1>{coverMessages.title}</h1>
                  <p className="cover-subtitle">{coverMessages.subtitle}</p>
                  <div className="cover-rule">
                    <span />
                    <Heart size={10} fill="currentColor" />
                    <span />
                  </div>
                  <p className="cover-date">{coverMessages.date}</p>
                </motion.div>

                <motion.div
                  className="open-cover-button"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.65 }}
                >
                  <span>Open our story</span>
                  <ArrowUpRight size={17} />
                </motion.div>

                <p className="cover-signature">{coverMessages.signature}</p>
              </div>

              <div className="book-ribbon" />
              <div className="book-corner corner-tl" />
              <div className="book-corner corner-tr" />
              <div className="book-corner corner-bl" />
              <div className="book-corner corner-br" />
            </motion.button>
          </motion.div>

          <motion.div
            className="cover-footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.05 }}
          >
            <span>Est. 2025</span>
            <i />
            <span>Pyaar · Yaadein · Hum</span>
          </motion.div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
