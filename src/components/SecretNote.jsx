import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Heart } from 'lucide-react';
import { secretMessages } from '../data/messages';

let messageIndex = 0;

export default function SecretNote({ style = {}, className = '' }) {
  const [revealed, setRevealed] = useState(false);
  const [message, setMessage] = useState('');

  const handleClick = (e) => {
    e.stopPropagation();
    if (!revealed) {
      setMessage(secretMessages[messageIndex % secretMessages.length]);
      messageIndex++;
      setRevealed(true);
      setTimeout(() => setRevealed(false), 4000);
    }
  };

  return (
    <div className={`relative inline-block ${className}`} style={style}>
      <motion.button
        onClick={handleClick}
        className="cursor-pointer relative z-10 p-1"
        whileHover={{ scale: 1.3 }}
        whileTap={{ scale: 0.9 }}
        animate={revealed ? {} : { scale: [1, 1.1, 1] }}
        transition={revealed ? {} : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Hidden love note"
        style={{ background: 'transparent', border: 'none' }}
      >
        <Heart
          size={16}
          className="text-[var(--dusty-rose)]"
          fill={revealed ? 'currentColor' : 'none'}
          strokeWidth={1.5}
        />
      </motion.button>

      <AnimatePresence>
        {revealed && (
          <motion.div
            className="absolute z-50 w-48 p-3 rounded-lg shadow-lg"
            style={{
              background: 'var(--warm-cream)',
              border: '1px solid var(--muted-blush)',
              bottom: '100%',
              left: '50%',
              marginBottom: 8,
            }}
            initial={{ opacity: 0, y: 10, x: '-50%', scale: 0.8 }}
            animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
            exit={{ opacity: 0, y: 10, x: '-50%', scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <p
              className="text-center text-sm"
              style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--deep-wine)' }}
            >
              {message}
            </p>
            {/* Triangle pointer */}
            <div
              className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rotate-45"
              style={{
                bottom: -6,
                background: 'var(--warm-cream)',
                border: '1px solid var(--muted-blush)',
                borderTop: 'none',
                borderLeft: 'none',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
