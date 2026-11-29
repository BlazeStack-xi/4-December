import { motion } from 'framer-motion';
import { Heart, Calendar, Sparkles } from 'lucide-react';
import Photo from '../Photo';
import { getMemoriesByChapter } from '../../data/memories';
import { memoryCounter } from '../../data/messages';

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function PageTimeline({ onPhotoClick }) {
  const photos = getMemoriesByChapter('timeline');

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="min-h-full px-4 py-6 sm:px-8 sm:py-8 relative"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* Header */}
        <motion.div className="text-center mb-6" variants={fadeUp}>
          <div className="inline-flex items-center gap-1 text-[11px] tracking-[0.2em] uppercase text-[var(--soft-brown)] font-medium mb-1">
            <Sparkles size={11} className="text-[var(--dusty-rose)]" />
            <span>Chapter Seven</span>
            <Sparkles size={11} className="text-[var(--dusty-rose)]" />
          </div>
          <h2
            className="text-2xl sm:text-3xl mb-1"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
          >
            Our Beautiful Journey
          </h2>
          <p
            className="text-xs sm:text-sm font-medium tracking-wide text-[var(--gold-accent)]"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            4-12-2025  —  4-12-2026  •  Happy Anniversary
          </p>
        </motion.div>

        {/* Memory Counter Card */}
        <motion.div
          className="max-w-xs mx-auto mb-8 p-3 rounded-xl bg-white/70 border border-[#C89D56]/30 shadow-sm flex items-center justify-around text-center"
          variants={fadeUp}
        >
          <div>
            <p className="text-xl sm:text-2xl font-semibold text-[var(--deep-wine)]" style={{ fontFamily: 'var(--font-serif)' }}>
              {memoryCounter.days}
            </p>
            <p className="text-[10px] uppercase tracking-wider text-[var(--soft-brown)]">Days of Love</p>
          </div>
          <div className="w-[1px] h-8 bg-black/10" />
          <div>
            <p className="text-xl sm:text-2xl font-semibold text-[var(--deep-wine)]" style={{ fontFamily: 'var(--font-serif)' }}>
              {memoryCounter.memories}
            </p>
            <p className="text-[10px] uppercase tracking-wider text-[var(--soft-brown)]">Little Moments</p>
          </div>
          <div className="w-[1px] h-8 bg-black/10" />
          <div>
            <p className="text-lg sm:text-xl font-semibold text-[var(--deep-wine)]" style={{ fontFamily: 'var(--font-serif)' }}>
              1
            </p>
            <p className="text-[10px] uppercase tracking-wider text-[var(--soft-brown)]">Forever Person</p>
          </div>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative max-w-sm mx-auto pl-2">
          {/* Timeline center line */}
          <div
            className="absolute left-6 top-2 bottom-4 w-[2px]"
            style={{
              background: 'linear-gradient(180deg, var(--dusty-rose) 0%, var(--gold-accent) 50%, var(--deep-wine) 100%)',
              opacity: 0.4,
            }}
          />

          {photos.map((photo, i) => {
            const isAnniversary = i === photos.length - 1;

            return (
              <motion.div
                key={photo.id}
                className="relative flex items-start gap-4 mb-7"
                variants={fadeUp}
              >
                {/* Milestone Node */}
                <div className="relative z-10 flex-shrink-0 mt-1">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shadow-sm ${
                      isAnniversary ? 'gold-badge' : 'bg-[var(--warm-cream)] border-2 border-[var(--dusty-rose)]'
                    }`}
                  >
                    {isAnniversary ? (
                      <Heart size={14} className="text-[#6D3B4C]" fill="currentColor" />
                    ) : (
                      <Calendar size={13} className="text-[var(--deep-wine)]" />
                    )}
                  </div>
                </div>

                {/* Milestone Details */}
                <div className="flex-1 pt-0.5">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium tracking-wider uppercase mb-1.5 ${
                      isAnniversary ? 'gold-badge font-semibold' : 'bg-black/5 text-[var(--soft-brown)]'
                    }`}
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {photo.date}
                  </span>

                  <div style={{ maxWidth: 220 }}>
                    <Photo
                      src={photo.image}
                      caption={photo.caption}
                      rotation={i % 2 === 0 ? -2 : 2}
                      layout="polaroid"
                      aspectRatio="3/4"
                      onClick={() => onPhotoClick(photos, i)}
                    />
                  </div>

                  {photo.description && (
                    <p
                      className="mt-1.5 text-sm leading-relaxed"
                      style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--dark-ink)', opacity: 0.85 }}
                    >
                      {photo.description}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
