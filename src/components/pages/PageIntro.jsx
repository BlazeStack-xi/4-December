import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import Photo from '../Photo';
import SecretNote from '../SecretNote';
import { introMessages } from '../../data/messages';
import { getMemoriesByChapter } from '../../data/memories';

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function PageIntro({ onPhotoClick }) {
  const photos = getMemoriesByChapter('intro');
  const photo = photos[0];

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="min-h-full flex flex-col items-center justify-center px-4 py-6 sm:px-8 sm:py-8 relative"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* Anniversary Badge */}
        <motion.div className="mb-4" variants={fadeUp}>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full gold-badge text-xs font-medium tracking-wider uppercase">
            <Sparkles size={12} className="text-[#C89D56]" />
            <span>4 Dec • Anniversary Chapter</span>
            <Sparkles size={12} className="text-[#C89D56]" />
          </div>
        </motion.div>

        {/* Main Quote */}
        <motion.div className="text-center max-w-sm sm:max-w-md mb-5" variants={fadeUp}>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl leading-tight mb-2"
            style={{
              fontFamily: 'var(--font-serif)',
              color: 'var(--deep-wine)',
              letterSpacing: '0.01em',
            }}
          >
            {introMessages.quote.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i === 0 && <br />}
              </span>
            ))}
          </h2>
        </motion.div>

        {/* Decorative Divider */}
        <motion.div
          className="flex items-center gap-3 mb-6 opacity-60"
          variants={fadeUp}
        >
          <div className="w-12 h-[1px] bg-[var(--dusty-rose)]" />
          <Heart size={12} className="text-[var(--dusty-rose)]" fill="currentColor" />
          <div className="w-12 h-[1px] bg-[var(--dusty-rose)]" />
        </motion.div>

        {/* Centerpiece anniversary photo with Double Washi Tape & Natural Aspect Ratio */}
        {photo && (
          <motion.div
            className="relative mb-6 w-full max-w-[340px] sm:max-w-[420px]"
            variants={fadeUp}
          >
            {/* Corner washi tapes */}
            <div className="tape tape-corner-left" />
            <div className="tape tape-corner-right" />

            <div
              className="paper-texture bg-white p-2.5 sm:p-3 rounded-[3px]"
              style={{
                boxShadow:
                  '0 10px 30px rgba(60, 48, 45, 0.16), 0 2px 6px rgba(60, 48, 45, 0.08)',
              }}
            >
              <Photo
                src={photo.image}
                caption={photo.caption}
                date="4 Dec 2025"
                rotation={-0.5}
                layout="polaroid"
                aspectRatio="natural"
                maxHeight="240px"
                priority={true}
                onClick={() => onPhotoClick(photos, 0)}
              />
            </div>
          </motion.div>
        )}

        {/* Handwritten Note */}
        <motion.p
          className="text-center max-w-sm sm:max-w-md leading-relaxed px-2"
          style={{
            fontFamily: 'var(--font-handwritten)',
            color: 'var(--dark-ink)',
            fontSize: '1.08rem',
            lineHeight: 1.65,
          }}
          variants={fadeUp}
        >
          {introMessages.note}
        </motion.p>

        {/* Tiny hearts */}
        <motion.div className="flex gap-2.5 mt-5 opacity-50" variants={fadeUp}>
          <Heart size={10} className="text-[var(--dusty-rose)]" fill="currentColor" />
          <Heart size={8} className="text-[var(--deep-wine)]" fill="currentColor" />
          <Heart size={10} className="text-[var(--dusty-rose)]" fill="currentColor" />
        </motion.div>

        {/* Secret love note */}
        <SecretNote className="absolute bottom-6 right-6" />
      </motion.div>
    </div>
  );
}
