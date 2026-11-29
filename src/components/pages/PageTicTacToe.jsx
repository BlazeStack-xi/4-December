import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const board = ['×', '', 'heart', '', 'heart', '×', 'heart', '', '×'];

export default function PageTicTacToe() {
  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="relative z-10 min-h-full flex flex-col items-center justify-center px-4 py-7"
        initial={{ opacity: 0, rotate: -1 }}
        animate={{ opacity: 1, rotate: 0 }}
      >
        <p
          className="text-center text-lg"
          style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
        >
          out of all the games...
        </p>
        <h2
          className="mb-5 text-center text-3xl sm:text-4xl leading-tight"
          style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--deep-wine)' }}
        >
          You won my<br />heart ♡
        </h2>

        <div
          className="paper-texture grid grid-cols-3 overflow-hidden"
          role="img"
          aria-label="A tic-tac-toe board where hearts win diagonally"
          style={{
            width: 'min(76vw, 290px)',
            aspectRatio: '1',
            background: 'rgba(255, 252, 244, .62)',
            border: '2px solid #51423b',
            borderRadius: 8,
            transform: 'rotate(-2deg)',
          }}
        >
          {board.map((cell, index) => (
            <div
              key={index}
              className="flex items-center justify-center"
              style={{
                borderRight: index % 3 !== 2 ? '2px solid #51423b' : 'none',
                borderBottom: index < 6 ? '2px solid #51423b' : 'none',
              }}
            >
              {cell === 'heart' ? (
                <Heart
                  size={34}
                  className="text-[#c74f5d]"
                  fill="currentColor"
                  style={{ transform: `rotate(${index % 2 ? -8 : 7}deg)` }}
                />
              ) : cell === '×' ? (
                <span
                  className="text-4xl"
                  style={{ fontFamily: 'var(--font-handwritten)', color: '#49413c' }}
                >
                  ×
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <motion.div
          className="mt-5 flex items-center gap-2 rounded-full px-4 py-2"
          style={{ background: '#f4e3d7', color: 'var(--deep-wine)' }}
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        >
          <Sparkles size={15} />
          <span style={{ fontFamily: 'var(--font-handwritten)' }}>My favourite game, ever.</span>
          <Heart size={14} fill="currentColor" />
        </motion.div>
      </motion.div>
    </div>
  );
}
