import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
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
        className="min-h-full px-4 py-5 sm:px-8 sm:py-7 relative"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* Header */}
        <motion.div className="text-center mb-4" variants={fadeUp}>
          <div className="inline-flex items-center gap-1 text-[11px] tracking-[0.2em] uppercase text-[var(--soft-brown)] font-medium mb-1">
            <Sparkles size={11} className="text-[var(--dusty-rose)]" />
            <span>Chapter Nine</span>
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
            4 Dec 2025  —  4 Dec 2026  •  Happy Anniversary
          </p>
        </motion.div>

        {/* Memory Counter Card */}
        <motion.div
          className="paper-texture max-w-xs mx-auto mb-4 p-2.5 rounded-xl bg-white/70 border border-[#C89D56]/30 shadow-sm flex items-center justify-around text-center"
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

        {/* Keepsake timeline */}
        <div className="relative max-w-sm mx-auto space-y-2.5 pl-5">
          <div
            className="absolute left-[9px] top-3 bottom-3 w-[2px]"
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
                className="relative"
                variants={fadeUp}
              >
                <div
                  className="absolute -left-[21px] top-3 z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#fffaf1] shadow-sm"
                  style={{ background: isAnniversary ? 'var(--gold-light)' : 'var(--muted-blush)' }}
                >
                  {isAnniversary ? (
                    <Heart size={10} className="text-[var(--deep-wine)]" fill="currentColor" />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--deep-wine)]" />
                  )}
                </div>

                <div
                  className="paper-texture flex items-center gap-3 rounded-xl border p-2.5"
                  style={{
                    background: isAnniversary ? 'linear-gradient(135deg, #fff9eb, #f3e5c9)' : 'rgba(255, 252, 246, .88)',
                    borderColor: isAnniversary ? 'rgba(200, 157, 86, .48)' : 'rgba(139, 117, 103, .18)',
                    boxShadow: '0 4px 12px rgba(60, 48, 45, .075)',
                  }}
                >
                  <div className="w-[82px] flex-shrink-0">
                    <Photo
                      src={photo.image}
                      alt={photo.caption}
                      caption={photo.caption}
                      rotation={i % 2 === 0 ? -1.5 : 1.5}
                      layout={i % 2 === 0 ? 'tape' : 'polaroid'}
                      aspectRatio="1/1"
                      showCaption={false}
                      showDate={false}
                      onClick={() => onPhotoClick(photos, i)}
                    />
                  </div>

                  <div className="min-w-0 flex-1 py-0.5">
                    <span
                      className="inline-flex max-w-full items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide"
                      style={{
                        background: isAnniversary ? 'rgba(200, 157, 86, .2)' : 'rgba(109, 59, 76, .07)',
                        color: 'var(--deep-wine)',
                      }}
                    >
                      {isAnniversary && <Heart size={10} fill="currentColor" />}
                      {photo.date}
                    </span>
                    <p
                      className="mt-1 text-[15px] leading-tight"
                      style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
                    >
                      {photo.caption}
                    </p>
                    {photo.description && (
                      <p
                        className="mt-1 text-sm leading-snug text-[#594a42]"
                        style={{
                          fontFamily: 'var(--font-handwritten)',
                          display: '-webkit-box',
                          WebkitBoxOrient: 'vertical',
                          WebkitLineClamp: 2,
                          overflow: 'hidden',
                        }}
                      >
                        {photo.description}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
