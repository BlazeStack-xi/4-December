import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Heart } from 'lucide-react';
import { envelopeMessage } from '../data/messages';

export default function Envelope({ className = '' }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`relative ${className}`}>
      {/* Closed envelope */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="relative cursor-pointer group"
        style={{ background: 'transparent', border: 'none' }}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.98 }}
        aria-label="Open secret envelope"
      >
        <div
          className="w-20 h-14 rounded-sm flex items-center justify-center relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, var(--warm-cream) 0%, #EDE3D3 100%)',
            border: '1px solid rgba(139, 117, 103, 0.2)',
            boxShadow: '0 2px 8px rgba(60, 48, 45, 0.1)',
          }}
        >
          {/* Envelope flap */}
          <div
            className="absolute top-0 left-0 right-0 h-7"
            style={{
              background: 'linear-gradient(180deg, #E8DCCC 0%, var(--warm-cream) 100%)',
              clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
              borderBottom: '1px solid rgba(139, 117, 103, 0.1)',
            }}
          />
          <Heart size={14} className="text-[var(--dusty-rose)] mt-2" fill="currentColor" />
        </div>
        <p
          className="text-center mt-1 text-xs"
          style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
        >
          A surprise ♡
        </p>
      </motion.button>

      {/* Open envelope modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[999] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsOpen(false)} />

            <motion.div
              className="relative z-10 max-w-sm w-full"
              initial={{ y: 50, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              {/* Letter */}
              <div
                className="p-6 sm:p-8 rounded-lg paper-texture"
                style={{
                  background: 'linear-gradient(170deg, var(--warm-cream) 0%, #F5ECDF 100%)',
                  boxShadow: '0 20px 60px rgba(60, 48, 45, 0.25)',
                  border: '1px solid rgba(139, 117, 103, 0.15)',
                }}
              >
                {/* Wax seal */}
                <div className="flex justify-center mb-4">
                  <motion.div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(135deg, var(--deep-wine) 0%, #8a4a5e 100%)',
                      boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.1), 0 2px 8px rgba(113, 63, 80, 0.3)',
                    }}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                  >
                    <Heart size={20} className="text-[var(--muted-blush)]" fill="currentColor" />
                  </motion.div>
                </div>

                <motion.h3
                  className="text-center mb-4 text-xl"
                  style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  {envelopeMessage.title}
                </motion.h3>

                <motion.p
                  className="text-center leading-relaxed"
                  style={{
                    fontFamily: 'var(--font-handwritten)',
                    color: 'var(--dark-ink)',
                    fontSize: '1.05rem',
                    lineHeight: 1.8,
                  }}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  {envelopeMessage.message}
                </motion.p>

                <motion.button
                  onClick={() => setIsOpen(false)}
                  className="mx-auto mt-6 block px-6 py-2 rounded-full text-sm cursor-pointer"
                  style={{
                    fontFamily: 'var(--font-handwritten)',
                    background: 'var(--deep-wine)',
                    color: 'var(--warm-cream)',
                    border: 'none',
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  Close with love ♡
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
