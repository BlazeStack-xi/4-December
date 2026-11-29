import { motion } from 'framer-motion';
import { Heart, MapPin, Sparkles } from 'lucide-react';
import Photo from '../Photo';
import SecretNote from '../SecretNote';
import { beginningMessages } from '../../data/messages';
import { getMemoriesByChapter } from '../../data/memories';

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function PageBeginning({ onPhotoClick }) {
  const photos = getMemoriesByChapter('beginning');

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="min-h-full px-4 py-5 sm:px-8 sm:py-7 relative"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* Top Washi Tape */}
        <div className="washi-tape top-2 left-6 right-16 sm:left-12 sm:right-28" />

        {/* Chapter Title */}
        <motion.div className="text-center mb-3 mt-2" variants={fadeUp}>
          <div className="inline-flex items-center gap-1 text-[11px] tracking-[0.2em] uppercase text-[var(--soft-brown)] font-medium mb-1">
            <Sparkles size={11} className="text-[var(--dusty-rose)]" />
            <span>Chapter Two</span>
            <Sparkles size={11} className="text-[var(--dusty-rose)]" />
          </div>
          <h2
            className="text-2xl sm:text-3xl"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
          >
            {beginningMessages.title}
          </h2>
          <div className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full bg-[var(--muted-blush)]/70 text-[var(--deep-wine)] text-xs font-medium">
            <MapPin size={11} />
            <span>{beginningMessages.dateLabel}</span>
          </div>
        </motion.div>

        {/* Description */}
        <motion.p
          className="text-center max-w-sm sm:max-w-md mx-auto mb-3 leading-relaxed px-2"
          style={{
            fontFamily: 'var(--font-handwritten)',
            color: 'var(--dark-ink)',
            fontSize: '1.05rem',
            lineHeight: 1.6,
          }}
          variants={fadeUp}
        >
          {beginningMessages.description}
        </motion.p>

        {/* Photo Arrangement */}
        <div className="relative max-w-md mx-auto space-y-3">
          {/* Main Photo - 1st Day */}
          {photos[0] && (
            <motion.div
              className="relative mx-auto"
              style={{ maxWidth: 205 }}
              variants={fadeUp}
            >
              <Photo
                src={photos[0].image}
                caption={photos[0].caption}
                date={photos[0].date}
                rotation={-2}
                layout="tape"
                aspectRatio="4/3"
                priority={true}
                onClick={() => onPhotoClick(photos, 0)}
              />
            </motion.div>
          )}

          {/* Two Photos Side by Side: First meet + First meet selfie */}
          <motion.div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-sm mx-auto" variants={fadeUp}>
            {photos[1] && (
              <div>
                <Photo
                  src={photos[1].image}
                  caption={photos[1].caption}
                  date={photos[1].date}
                  rotation={2.5}
                  layout="polaroid"
                  aspectRatio="1/1"
                  onClick={() => onPhotoClick(photos, 1)}
                />
              </div>
            )}
            {photos[2] && (
              <div>
                <Photo
                  src={photos[2].image}
                  caption={photos[2].caption}
                  date={photos[2].date}
                  rotation={-2.5}
                  layout="polaroid"
                  aspectRatio="1/1"
                  onClick={() => onPhotoClick(photos, 2)}
                />
              </div>
            )}
          </motion.div>

          {/* Thumbs up photo */}
          {photos[3] && (
            <motion.div
              className="mx-auto"
              style={{ maxWidth: 185 }}
              variants={fadeUp}
            >
              <Photo
                src={photos[3].image}
                caption={photos[3].caption}
                date={photos[3].date}
                rotation={1.5}
                layout="pinned"
                aspectRatio="4/3"
                onClick={() => onPhotoClick(photos, 3)}
              />
            </motion.div>
          )}
        </div>

        {/* Bottom Doodle */}
        <motion.div className="flex justify-center items-center gap-2 mt-4 opacity-40" variants={fadeUp}>
          <div className="w-8 h-[1px] bg-[var(--dusty-rose)]" />
          <Heart size={14} className="text-[var(--dusty-rose)]" fill="currentColor" />
          <div className="w-8 h-[1px] bg-[var(--dusty-rose)]" />
        </motion.div>

        <SecretNote className="absolute top-16 left-4" />
      </motion.div>
    </div>
  );
}
