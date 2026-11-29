import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const keepsakes = [
  ['12', 'MONTHS'],
  ['52', 'WEEKS'],
  ['365', 'DAYS'],
  ['8,760', 'HOURS'],
  ['525,600', 'MINUTES'],
];

export default function PageTogether() {
  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="relative z-10 min-h-full flex flex-col items-center px-4 py-7 sm:px-8"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Sparkles size={18} className="text-[#b8874b] mb-1" />
        <h2
          className="text-center text-2xl sm:text-3xl leading-tight"
          style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
        >
          Our first year,<br />written in time
        </h2>
        <p
          className="mt-2 mb-5 text-center text-sm"
          style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
        >
          4 Dec 2025 to 4 Dec 2026 • and every moment after
        </p>

        <div
          className="paper-texture w-full max-w-sm p-3 sm:p-4 space-y-2"
          style={{
            background: 'linear-gradient(145deg, #b27b45, #d0a46c 52%, #a66f3e)',
            boxShadow: '0 12px 26px rgba(83, 54, 30, .2)',
            border: '1px solid rgba(112, 73, 42, .35)',
          }}
        >
          {keepsakes.map(([value, unit], index) => (
            <motion.div
              key={unit}
              className="flex items-center gap-2 sm:gap-3 px-2 py-1.5"
              style={{
                background: 'rgba(255, 248, 235, .18)',
                borderBottom: '1px dashed rgba(255, 250, 239, .35)',
              }}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <span
                className="w-[86px] flex-shrink-0 text-right text-xl sm:text-2xl font-bold"
                style={{ color: '#fff3de', fontFamily: 'var(--font-serif)' }}
              >
                {value}
              </span>
              <span className="flex gap-0.5 sm:gap-1" aria-label={unit.toLowerCase()}>
                {[...unit].map((letter, letterIndex) => (
                  <span
                    key={`${letter}-${letterIndex}`}
                    aria-hidden="true"
                    className="w-[18px] h-[22px] sm:w-5 sm:h-6 flex items-center justify-center rounded-[2px] text-[10px] sm:text-xs font-bold"
                    style={{
                      color: '#332a25',
                      background: 'linear-gradient(145deg, #fffdf6, #e8dfd0)',
                      boxShadow: '0 2px 2px rgba(48, 34, 24, .24)',
                    }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            </motion.div>
          ))}
          <div className="flex justify-center pt-2">
            <Heart size={20} fill="#8d3144" stroke="#fff1df" />
          </div>
        </div>

        <p
          className="max-w-xs mt-5 text-center text-xl leading-snug"
          style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--dark-ink)' }}
        >
          All those numbers, and still not enough to measure how much I love you, Gigi.
        </p>
        <span className="mt-3 text-sm tracking-widest text-[var(--deep-wine)]">— Shikhu ♡</span>
      </motion.div>
    </div>
  );
}
