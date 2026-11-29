import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import Photo from '../Photo';
import { getMemoriesByChapter } from '../../data/memories';

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.04, delayChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 14, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
};

// Varied layout patterns for visual scrapbook interest
const layoutPatterns = [
  { w: 'w-[48%] sm:w-[31%] md:w-[23%]', rot: -2, layout: 'polaroid', ratio: '3/4' },
  { w: 'w-[48%] sm:w-[31%] md:w-[23%]', rot: 2.5, layout: 'tape', ratio: '4/3' },
  { w: 'w-[48%] sm:w-[31%] md:w-[23%]', rot: -1.5, layout: 'polaroid', ratio: '1/1' },
  { w: 'w-[48%] sm:w-[31%] md:w-[23%]', rot: 3, layout: 'pinned', ratio: '3/4' },
  { w: 'w-[48%] sm:w-[31%] md:w-[23%]', rot: -3, layout: 'filmstrip', ratio: '4/3' },
  { w: 'w-[48%] sm:w-[31%] md:w-[23%]', rot: 1.5, layout: 'stamp', ratio: '1/1' },
];

export default function PagePhotoWall({ onPhotoClick }) {
  const photos = getMemoriesByChapter('photo-wall');

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="min-h-full px-3 py-6 sm:px-6 sm:py-8 relative"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* Header */}
        <motion.div className="text-center mb-5" variants={fadeUp}>
          <div className="inline-flex items-center gap-1 text-[11px] tracking-[0.2em] uppercase text-[var(--soft-brown)] font-medium mb-1">
            <Sparkles size={11} className="text-[var(--dusty-rose)]" />
            <span>Chapter Nine</span>
            <Sparkles size={11} className="text-[var(--dusty-rose)]" />
          </div>
          <h2
            className="text-2xl sm:text-3xl mb-1"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
          >
            If I Could Keep Every Moment...
          </h2>
          <p
            className="text-xs sm:text-sm"
            style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
          >
            All our little memories • Tap any picture to open in full screen ♡
          </p>
        </motion.div>

        {/* Responsive Photo Collage Wall */}
        <div className="flex flex-wrap gap-2.5 sm:gap-3.5 justify-center max-w-4xl mx-auto items-start">
          {photos.map((photo, i) => {
            const pattern = layoutPatterns[i % layoutPatterns.length];

            return (
              <motion.div
                key={photo.id}
                className={`flex-shrink-0 ${pattern.w}`}
                variants={fadeUp}
              >
                <Photo
                  src={photo.image}
                  caption={photo.caption}
                  date={photo.date}
                  rotation={pattern.rot}
                  layout={pattern.layout}
                  aspectRatio={pattern.ratio}
                  showCaption={true}
                  showDate={true}
                  onClick={() => onPhotoClick(photos, i)}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div className="text-center mt-8 mb-4 opacity-60" variants={fadeUp}>
          <p
            className="inline-flex items-center gap-1.5 text-sm"
            style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
          >
            <Heart size={12} className="text-[var(--dusty-rose)]" fill="currentColor" />
            ...I would still need a million more pages with you ♡
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
