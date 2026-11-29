import { motion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import Photo from '../Photo';
import SecretNote from '../SecretNote';
import { finaleMessages } from '../../data/messages';
import { getMemoriesByChapter } from '../../data/memories';

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function PageFinale({ onRestart, onPhotoClick }) {
  const finalePhotos = getMemoriesByChapter('finale');
  const finalePhoto = finalePhotos[0];

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="min-h-full flex flex-col items-center justify-center px-4 py-6 sm:px-8 sm:py-8 relative"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* Chapter Header */}
        <motion.div className="text-center mb-4" variants={fadeUp}>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full gold-badge text-xs font-semibold tracking-wider uppercase mb-2">
            <Sparkles size={12} className="text-[#C89D56]" />
            <span>4 Dec • Forever Chapter</span>
            <Sparkles size={12} className="text-[#C89D56]" />
          </div>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
          >
            {finaleMessages.title}
          </h2>
        </motion.div>

        {/* Heart Collage Photo with Natural Proportions */}
        {finalePhoto && (
          <motion.div
            className="mb-5 w-full max-w-[280px] sm:max-w-[320px] relative"
            variants={fadeUp}
          >
            <div className="tape tape-corner-left" />
            <div className="tape tape-corner-right" />

            <div
              className="paper-texture bg-white p-2.5 rounded-[2px]"
              style={{
                boxShadow: '0 12px 36px rgba(60, 48, 45, 0.2), 0 2px 6px rgba(60, 48, 45, 0.08)',
              }}
            >
              <Photo
                src={finalePhoto.image}
                caption={finalePhoto.caption}
                date="4 Dec 2026"
                rotation={0}
                layout="polaroid"
                aspectRatio="natural"
                maxHeight="320px"
                priority={true}
                onClick={() => onPhotoClick(finalePhotos, 0)}
              />
            </div>
          </motion.div>
        )}

        {/* Closing Message */}
        <motion.div
          className="text-center max-w-sm sm:max-w-md mb-4 px-2"
          variants={fadeUp}
        >
          {finaleMessages.message.split('\n').map((line, i) => (
            <p
              key={i}
              className="mb-1.5"
              style={{
                fontFamily: 'var(--font-handwritten)',
                color: 'var(--dark-ink)',
                fontSize: '1.1rem',
                lineHeight: 1.6,
              }}
            >
              {line}
            </p>
          ))}
        </motion.div>

        {/* Anniversary Highlight */}
        <motion.div className="text-center mb-6" variants={fadeUp}>
          <p
            className="text-2xl sm:text-3xl font-semibold mb-1"
            style={{
              fontFamily: 'var(--font-serif)',
              color: 'var(--deep-wine)',
            }}
          >
            {finaleMessages.anniversary}
          </p>
          <p
            className="text-xs sm:text-sm font-medium tracking-widest text-[var(--gold-accent)] uppercase"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            {finaleMessages.dateHighlight}
          </p>
        </motion.div>

        {/* Restart Button */}
        <motion.button
          onClick={onRestart}
          className="px-8 py-3 rounded-full cursor-pointer flex items-center gap-2.5 text-sm sm:text-base font-medium shadow-lg"
          style={{
            fontFamily: 'var(--font-sans)',
            background: 'linear-gradient(135deg, var(--deep-wine) 0%, #854359 100%)',
            color: 'var(--warm-cream)',
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 24px rgba(109, 59, 76, 0.35)',
          }}
          variants={fadeUp}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
        >
          <RotateCcw size={16} />
          <span>{finaleMessages.restart}</span>
        </motion.button>

        {/* Floating hearts */}
        <motion.div className="flex gap-3 mt-6 opacity-40" variants={fadeUp}>
          {[12, 9, 14, 9, 12].map((size, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.2 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
            >
              <Heart size={size} className="text-[var(--dusty-rose)]" fill="currentColor" />
            </motion.div>
          ))}
        </motion.div>

        <SecretNote className="absolute top-12 right-6" />
      </motion.div>
    </div>
  );
}
