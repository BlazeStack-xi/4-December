import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, X, Heart } from 'lucide-react';
import chapters from '../data/chapters';

export default function ChapterDrawer({ isOpen, onClose, currentPage, isDesktop, onSelectPage }) {
  const pageChapters = chapters.slice(1); // Skip cover

  const isChapterActive = (pageIndex) => {
    if (isDesktop) {
      return currentPage === pageIndex || currentPage + 1 === pageIndex;
    }
    return currentPage === pageIndex;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[200] flex justify-start"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            onClick={onClose}
          />

          {/* Drawer panel */}
          <motion.aside
            className="relative z-10 w-[84vw] max-w-[340px] h-full flex flex-col paper-texture"
            style={{
              background: 'linear-gradient(165deg, #FFF8EF 0%, #F4EADF 100%)',
              boxShadow: '8px 0 32px rgba(60, 48, 45, 0.25)',
              borderRight: '1px solid rgba(139, 117, 103, 0.2)',
            }}
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          >
            {/* Header */}
            <div
              className="px-5 pt-5 pb-4 flex items-center justify-between border-b"
              style={{ borderColor: 'rgba(139, 117, 103, 0.15)' }}
            >
              <div className="flex items-center gap-2.5">
                <BookOpen size={18} className="text-[var(--deep-wine)]" />
                <div>
                  <h3
                    className="text-lg leading-tight"
                    style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
                  >
                    Table of Contents
                  </h3>
                  <p
                    className="text-xs"
                    style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
                  >
                    Jump to any memory ♡
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer hover:bg-black/5 transition-colors"
                style={{ border: 'none', background: 'transparent' }}
                aria-label="Close chapters"
              >
                <X size={18} className="text-[var(--soft-brown)]" />
              </button>
            </div>

            {/* Chapter list */}
            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1.5">
              {pageChapters.map((ch, idx) => {
                const active = isChapterActive(idx);
                return (
                  <motion.button
                    key={ch.id}
                    onClick={() => {
                      onSelectPage(idx);
                      onClose();
                    }}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full text-left px-3.5 py-2.5 rounded-lg flex items-center gap-3 cursor-pointer transition-colors"
                    style={{
                      background: active ? 'rgba(217, 160, 167, 0.22)' : 'transparent',
                      border: active
                        ? '1px solid rgba(113, 63, 80, 0.2)'
                        : '1px solid transparent',
                    }}
                  >
                    <span
                      className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-medium"
                      style={{
                        background: active ? 'var(--deep-wine)' : 'var(--paper-beige)',
                        color: active ? 'var(--warm-cream)' : 'var(--soft-brown)',
                        fontFamily: 'var(--font-sans)',
                      }}
                    >
                      {String(ch.number).padStart(2, '0')}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p
                        className="text-sm truncate"
                        style={{
                          fontFamily: 'var(--font-serif)',
                          color: active ? 'var(--deep-wine)' : 'var(--dark-ink)',
                          fontWeight: active ? 600 : 500,
                        }}
                      >
                        {ch.title}
                      </p>
                      <p
                        className="text-xs truncate"
                        style={{
                          fontFamily: 'var(--font-handwritten)',
                          color: 'var(--soft-brown)',
                        }}
                      >
                        {ch.subtitle.replace('\n', ' ')}
                      </p>
                    </div>

                    {active && (
                      <Heart
                        size={13}
                        className="text-[var(--deep-wine)] flex-shrink-0"
                        fill="currentColor"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Footer */}
            <div
              className="px-5 py-3 text-center border-t"
              style={{ borderColor: 'rgba(139, 117, 103, 0.12)' }}
            >
              <p
                className="text-xs"
                style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
              >
                Our Little Book — 4 Dec 2025 to 4 Dec 2026 ♡
              </p>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
