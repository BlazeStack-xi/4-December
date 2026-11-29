import { AnimatePresence, motion } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { ArrowUpRight, Heart, Sparkles } from 'lucide-react';
import { coverMessages } from '../data/messages';
import { getMemoriesByChapter } from '../data/memories';

const RomanticPetalScene = lazy(() => import('./RomanticPetalScene'));

const petals = [
  [8, 18, 7], [14, 74, 5], [21, 38, 5], [29, 11, 6], [36, 88, 7],
  [43, 25, 5], [55, 8, 7], [61, 83, 5], [70, 19, 5], [78, 66, 7],
  [86, 31, 5], [91, 82, 5], [95, 12, 7], [18, 91, 5], [82, 92, 5],
];

export default function BookCover({ onOpen, isOpen }) {
  const coverPhoto = getMemoriesByChapter('beginning')
    .find((memory) => memory.caption === 'First meet selfie');

  return (
    <AnimatePresence mode="wait">
      {!isOpen && (
        <motion.section
          className="new-cover-stage paper-texture"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08, filter: 'blur(12px)' }}
          transition={{ duration: 0.8 }}
        >
          <div className="cover-grain" />
          <div className="cover-aura" />
          <Suspense fallback={null}>
            <RomanticPetalScene />
          </Suspense>

          {petals.map(([left, top, size], i) => (
            <motion.span
              key={i}
              className="cover-petal"
              style={{ left: `${left}%`, top: `${top}%`, width: size, height: size }}
              animate={{ opacity: [0.18, 0.72, 0.18], y: [0, 24, 0], rotate: [-16, 24, -16] }}
              transition={{ duration: 4.2 + (i % 5), repeat: Infinity, delay: i * 0.18 }}
            />
          ))}

          <motion.div
            className="cover-eyebrow"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            <span>4 Dec</span>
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
                <span>4 Dec</span>
                <div className="spine-stitched" />
                <span className="spine-year">25—26</span>
              </div>

              <div className="book-front">
                <div className="cover-frame outer" />
                <div className="cover-frame inner" />
                <div className="cover-photo-card">
                  {coverPhoto?.image && (
                    <img
                      className="cover-photo"
                      src={coverPhoto.image}
                      alt="Shikhu and Gigi sharing their first-meet selfie"
                    />
                  )}
                  <span className="cover-photo-caption">my favourite hello</span>
                  <motion.span
                    className="cover-photo-heart"
                    animate={{ scale: [1, 1.12, 1], rotate: [-8, 4, -8] }}
                    transition={{ duration: 2.8, repeat: Infinity }}
                  >
                    <Heart size={15} fill="currentColor" />
                  </motion.span>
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
                  <p className="cover-edition">OUR FIRST YEAR · AND FOREVER AFTER</p>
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
