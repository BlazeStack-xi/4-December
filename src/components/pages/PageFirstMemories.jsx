import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import Photo from '../Photo';
import { getMemoriesByChapter } from '../../data/memories';

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function PageFirstMemories({ onPhotoClick }) {
  const photos = getMemoriesByChapter('first-memories');

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="min-h-full px-4 py-5 sm:px-8 sm:py-7 relative"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* Header */}
        <motion.div className="text-center mb-4" variants={fadeUp}>
          <div className="inline-flex items-center gap-1 text-[11px] tracking-[0.2em] uppercase text-[var(--soft-brown)] font-medium mb-1">
            <Sparkles size={11} className="text-[var(--dusty-rose)]" />
            <span>Chapter Three</span>
            <Sparkles size={11} className="text-[var(--dusty-rose)]" />
          </div>
          <h2
            className="text-2xl sm:text-3xl mb-1"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
          >
            Little Moments, Big Feelings
          </h2>
          <p
            className="text-sm"
            style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
          >
            Our early memories • Click any photo to see it closer ♡
          </p>
        </motion.div>

        {/* Dynamic collage grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 max-w-md mx-auto items-start">
          {photos.map((photo, i) => {
            // Give specific layouts based on index
            const isFullWidth = i === 2 || i === 5;
            const rot = i % 2 === 0 ? -2.5 : 2.5;

            return (
              <motion.div
                key={photo.id}
                className={`${isFullWidth ? 'col-span-2 max-w-[280px] mx-auto w-full' : 'col-span-1'}`}
                variants={fadeUp}
              >
                <Photo
                  src={photo.image}
                  caption={photo.caption}
                  date={photo.date}
                  rotation={rot}
                  layout={photo.layout || 'polaroid'}
                  aspectRatio={isFullWidth ? '4/3' : '3/4'}
                  onClick={() => onPhotoClick(photos, i)}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div className="text-center mt-4 opacity-60" variants={fadeUp}>
          <p
            className="inline-flex items-center gap-1 text-sm"
            style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
          >
            <Heart size={12} className="text-[var(--dusty-rose)]" fill="currentColor" />
            Every little moment turned into forever
            <Heart size={12} className="text-[var(--dusty-rose)]" fill="currentColor" />
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
