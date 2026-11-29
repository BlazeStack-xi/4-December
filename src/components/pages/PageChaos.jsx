import { motion } from 'framer-motion';
import { Smile, Zap, Sparkles } from 'lucide-react';
import Photo from '../Photo';
import { getMemoriesByChapter } from '../../data/memories';

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const stickerDecorations = [
  { emoji: '😂', top: '12%', right: '8%', rotation: 15, size: 24 },
  { emoji: '🤪', bottom: '35%', left: '5%', rotation: -10, size: 20 },
  { emoji: '💕', top: '45%', right: '5%', rotation: 8, size: 18 },
  { emoji: '✨', bottom: '15%', right: '12%', rotation: -5, size: 22 },
];

export default function PageChaos({ onPhotoClick }) {
  const photos = getMemoriesByChapter('chaos');

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="min-h-full px-4 py-6 sm:px-8 sm:py-8 relative overflow-hidden"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* Sticker decorations */}
        {stickerDecorations.map((s, i) => (
          <motion.span
            key={i}
            className="absolute pointer-events-none"
            style={{
              top: s.top,
              bottom: s.bottom,
              left: s.left,
              right: s.right,
              fontSize: s.size,
              transform: `rotate(${s.rotation}deg)`,
              opacity: 0.7,
            }}
            animate={{ rotate: [s.rotation, s.rotation + 5, s.rotation - 3, s.rotation] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
          >
            {s.emoji}
          </motion.span>
        ))}

        {/* Header */}
        <motion.div className="text-center mb-6" variants={fadeUp}>
          <p
            className="text-xs tracking-[0.2em] uppercase mb-1"
            style={{ fontFamily: 'var(--font-sans)', color: 'var(--soft-brown)' }}
          >
            Chapter Eight
          </p>
          <h2
            className="text-2xl sm:text-3xl mb-1 flex items-center justify-center gap-2"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
          >
            <Zap size={20} className="text-[var(--dusty-rose)]" />
            Our Beautiful Little Chaos
          </h2>
          <p
            className="text-sm"
            style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
          >
            (the best kind of chaos)
          </p>
        </motion.div>

        {/* Messy scrapbook arrangement */}
        <div className="max-w-md mx-auto space-y-4">
          {/* First row - overlapping slightly */}
          <motion.div className="flex gap-2 justify-center relative" variants={fadeUp}>
            {photos[0] && (
              <div style={{ maxWidth: 165, transform: 'rotate(5deg)' }} className="relative z-10">
                <Photo
                  src={photos[0].image}
                  caption={photos[0].caption}
                  rotation={5}
                  layout="polaroid"
                  onClick={() => onPhotoClick(photos, 0)}
                />
              </div>
            )}
            {photos[1] && (
              <div style={{ maxWidth: 155, transform: 'rotate(-4deg)', marginTop: 20, marginLeft: -15 }}>
                <Photo
                  src={photos[1].image}
                  caption={photos[1].caption}
                  rotation={-4}
                  layout="tape"
                  onClick={() => onPhotoClick(photos, 1)}
                />
              </div>
            )}
          </motion.div>

          {/* Funny caption */}
          <motion.div
            className="mx-auto p-3 max-w-[220px]"
            style={{
              background: '#FFF9E3',
              transform: 'rotate(-2deg)',
              boxShadow: '2px 3px 6px rgba(0,0,0,0.08)',
            }}
            variants={fadeUp}
          >
            <p
              style={{
                fontFamily: 'var(--font-handwritten)',
                color: 'var(--dark-ink)',
                fontSize: '0.95rem',
                textAlign: 'center',
              }}
            >
              "We're definitely the weird couple and I love it" 😄
            </p>
          </motion.div>

          {/* More photos in a messy grid */}
          <motion.div className="flex gap-3 justify-center items-start" variants={fadeUp}>
            {photos[2] && (
              <div style={{ maxWidth: 140, marginTop: 10 }}>
                <Photo
                  src={photos[2].image}
                  caption={photos[2].caption}
                  rotation={3}
                  layout="polaroid"
                  onClick={() => onPhotoClick(photos, 2)}
                />
              </div>
            )}
            {photos[3] && (
              <div style={{ maxWidth: 150 }}>
                <Photo
                  src={photos[3].image}
                  caption={photos[3].caption}
                  rotation={-6}
                  layout="pinned"
                  onClick={() => onPhotoClick(photos, 3)}
                />
              </div>
            )}
          </motion.div>

          {/* Last photo */}
          {photos[4] && (
            <motion.div className="mx-auto" style={{ maxWidth: 180 }} variants={fadeUp}>
              <Photo
                src={photos[4].image}
                caption={photos[4].caption}
                rotation={2}
                layout="polaroid"
                onClick={() => onPhotoClick(photos, 4)}
              />
            </motion.div>
          )}
        </div>

        {/* Bottom playful text */}
        <motion.div className="text-center mt-6" variants={fadeUp}>
          <p
            className="inline-flex items-center gap-1"
            style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)', fontSize: '0.9rem', opacity: 0.6 }}
          >
            <Smile size={14} /> Perfectly imperfect, together <Sparkles size={14} />
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
