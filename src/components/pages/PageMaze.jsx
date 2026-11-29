import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const mazeWalls = [
  'M40 65 H110 V105 H72 V148 H145 V72 H205 V108 H171 V190 H238 V150 H270',
  'M70 30 V48 H145 V88 H190',
  'M110 105 V170 H72 V210 H130 V190 H171',
  'M205 30 V65 H250 V130 H220',
  'M145 148 V220 H198 V190',
  'M40 178 H92 V198',
];

export default function PageMaze() {
  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="relative z-10 min-h-full flex flex-col items-center justify-center px-4 py-7"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <p
          className="mb-1 text-center text-xs uppercase tracking-[0.2em]"
          style={{ color: 'var(--soft-brown)' }}
        >
          a tiny maze for my favourite person
        </p>
        <h2
          className="mb-4 text-center text-2xl sm:text-3xl"
          style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--dark-ink)' }}
        >
          Find your way to my heart
        </h2>

        <svg
          viewBox="0 0 310 255"
          className="w-full max-w-[330px]"
          role="img"
          aria-label="A hand-drawn maze with a heart at its centre"
        >
          <path
            d="M28 28 H282 V228 H28 Z"
            fill="rgba(255,255,255,.25)"
            stroke="#3b3632"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {mazeWalls.map((path, index) => (
            <path
              key={path}
              d={path}
              fill="none"
              stroke="#3b3632"
              strokeWidth={index % 2 ? 4 : 5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
          <motion.path
            d="M38 218 H58 V182 H95 V158 H130 V120 H159 V98"
            fill="none"
            stroke="#c75360"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="5 7"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.2 }}
          />
          <Heart x="143" y="82" size="31" fill="#c75360" stroke="#c75360" />
          <Heart x="31" y="207" size="18" fill="#c75360" stroke="#c75360" />
        </svg>

        <p
          className="mt-3 max-w-xs text-center text-2xl leading-tight"
          style={{ fontFamily: 'var(--font-handwritten)', color: '#39342f' }}
        >
          I’m so glad every path led me to you.
        </p>
        <span className="mt-2 flex items-center gap-1 text-sm text-[var(--deep-wine)]">
          Shikhu <Sparkles size={13} /> Gigi
        </span>
      </motion.div>
    </div>
  );
}
