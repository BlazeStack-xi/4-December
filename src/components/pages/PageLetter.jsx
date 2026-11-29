import { motion } from 'framer-motion';
import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { loveLetterContent } from '../../data/messages';

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function PageLetter() {
  const [isUnfolded, setIsUnfolded] = useState(false);

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="min-h-full flex flex-col items-center justify-start px-4 py-6 sm:px-8 sm:py-8 relative"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* Header */}
        <motion.div className="w-full max-w-full text-center mb-4" variants={fadeUp}>
          <div className="inline-flex items-center gap-1 text-[11px] tracking-[0.2em] uppercase text-[var(--soft-brown)] font-medium mb-1">
            <Sparkles size={11} className="text-[var(--dusty-rose)]" />
            <span>Chapter Ten</span>
            <Sparkles size={11} className="text-[var(--dusty-rose)]" />
          </div>
          <h2
            className="mx-auto max-w-full text-2xl sm:text-3xl leading-tight"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
          >
            A Little Letter From My Heart
          </h2>
          <p
            className="text-xs sm:text-sm"
            style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
          >
            Written for 4 Dec 2025 → 4 Dec 2026 • With all my love ♡
          </p>
        </motion.div>

        {/* Sealed Envelope / Prompt before unfolding */}
        {!isUnfolded && (
          <motion.button
            onClick={() => setIsUnfolded(true)}
            className="mt-6 w-full max-w-56 sm:max-w-64 cursor-pointer group"
            style={{ background: 'transparent', border: 'none' }}
            variants={fadeUp}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Unfold love letter"
          >
            <div
              className="w-full h-36 rounded-sm flex flex-col items-center justify-center relative p-4"
              style={{
                background: 'linear-gradient(165deg, #FFF9F0 0%, #EFE4D6 100%)',
                boxShadow: '0 8px 24px rgba(60, 48, 45, 0.18)',
                border: '1px solid rgba(139, 117, 103, 0.2)',
              }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-2"
                style={{
                  background: 'linear-gradient(135deg, var(--deep-wine) 0%, #8c4259 100%)',
                  boxShadow: '0 3px 10px rgba(109, 59, 76, 0.35)',
                }}
              >
                <Heart size={20} className="text-[var(--muted-blush)]" fill="currentColor" />
              </div>

              <p
                className="text-sm font-medium"
                style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
              >
                Sealed with Love
              </p>
              <p
                className="text-xs mt-1"
                style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
              >
                Tap to unfold letter ♡
              </p>
            </div>
          </motion.button>
        )}

        {/* Unfolded Letter */}
        {isUnfolded && (
          <motion.div
            className="w-full max-w-lg mt-3"
            initial={{ opacity: 0, rotateX: -35 }}
            animate={{ opacity: 1, rotateX: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div
              className="p-6 sm:p-8 rounded-sm paper-texture relative"
              style={{
                background: 'linear-gradient(175deg, #FFFDF8 0%, #F8EFE4 50%, #F1E5D6 100%)',
                boxShadow: '0 8px 30px rgba(60, 48, 45, 0.14)',
                border: '1px solid rgba(139, 117, 103, 0.18)',
              }}
            >
              {/* Top Wax Stamp Stamp */}
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-black/5">
                <span
                  className="text-xs uppercase tracking-widest text-[var(--gold-accent)] font-medium"
                  style={{ fontFamily: 'var(--font-sans)' }}
                >
                  4 Dec 2025  —  4 Dec 2026
                </span>
                <Heart size={14} className="text-[var(--dusty-rose)]" fill="currentColor" />
              </div>

              {/* Greeting */}
              <p
                className="mb-4 text-xl sm:text-2xl"
                style={{
                  fontFamily: 'var(--font-handwritten)',
                  color: 'var(--deep-wine)',
                  fontWeight: 600,
                }}
              >
                {loveLetterContent.greeting}
              </p>

              {/* Body */}
              <div>
                {loveLetterContent.body.split('\n\n').map((paragraph, i) => (
                  <p
                    key={i}
                    className="mb-4 leading-relaxed"
                    style={{
                      fontFamily: 'var(--font-handwritten)',
                      color: 'var(--dark-ink)',
                      fontSize: '1.08rem',
                      lineHeight: 1.75,
                    }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Closing */}
              <div className="mt-6 text-right">
                <p
                  className="text-lg"
                  style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--deep-wine)' }}
                >
                  {loveLetterContent.closing}
                </p>
                <p
                  className="text-2xl mt-1"
                  style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--dusty-rose)' }}
                >
                  {loveLetterContent.signature}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
