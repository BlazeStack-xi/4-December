import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const februaryDays = Array.from({ length: 35 }, (_, index) => {
  const day = index - 5;
  return day >= 1 && day <= 28 ? day : null;
});

export default function PageCalendar() {
  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="relative z-10 min-h-full flex flex-col items-center px-4 py-7 sm:px-8"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <h2
          className="text-center text-lg"
          style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--dark-ink)' }}
        >
          the day you made it official...
        </h2>
        <div
          className="paper-texture w-full max-w-sm mt-4 p-3 sm:p-5"
          style={{
            background: '#b57b55',
            boxShadow: '0 12px 28px rgba(74, 48, 34, .18)',
            transform: 'rotate(-1deg)',
          }}
        >
          <div
            className="paper-texture p-3 sm:p-5"
            style={{
              background: '#fffaf0',
              border: '8px solid #c96471',
              boxShadow: '0 2px 0 rgba(89, 49, 39, .15)',
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span
                className="text-xl sm:text-2xl tracking-[0.16em]"
                style={{ fontFamily: 'var(--font-serif)', color: '#322d2a' }}
              >
                FEBRUARY 2025
              </span>
              <Sparkles size={16} className="text-[#c96471]" />
            </div>
            <div className="grid grid-cols-7 gap-y-1 text-center">
              {weekdays.map((day, index) => (
                <span
                  key={`${day}-${index}`}
                  className="py-1 text-xs font-semibold"
                  style={{ color: '#8a6c5e' }}
                >
                  {day}
                </span>
              ))}
              {februaryDays.map((day, index) => (
                <span
                  key={index}
                  className="relative aspect-square flex items-center justify-center text-sm"
                  style={{
                    color: day === 10 ? '#fffaf0' : '#3f3934',
                    fontFamily: 'var(--font-handwritten)',
                    fontWeight: day === 10 ? 700 : 500,
                  }}
                >
                  {day === 10 && (
                    <Heart
                      size={31}
                      className="absolute text-[#c44756]"
                      fill="currentColor"
                      strokeWidth={0}
                    />
                  )}
                  <span className="relative z-10">{day || ''}</span>
                </span>
              ))}
            </div>
            <p
              className="mt-3 text-center text-lg sm:text-xl"
              style={{ fontFamily: 'var(--font-handwritten)', color: '#302c29' }}
            >
              Monday, February 10<br />
              <span className="text-[#b43f50]">A day I will never forget ♡</span>
            </p>
          </div>
        </div>
        <p
          className="mt-5 text-center text-2xl"
          style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
        >
          That little date became our forever.
        </p>
      </motion.div>
    </div>
  );
}
