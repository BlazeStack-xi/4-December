import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MessageCircle, Smartphone, Sparkles } from 'lucide-react';

export default function PageNotification() {
  const [noteOpen, setNoteOpen] = useState(false);

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="relative z-10 min-h-full flex flex-col items-center justify-center px-4 py-7"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p
          className="mb-1 text-center text-xs uppercase tracking-[0.22em]"
          style={{ color: 'var(--soft-brown)' }}
        >
          little things I know for sure
        </p>
        <h2
          className="mb-5 max-w-sm text-center text-2xl sm:text-3xl leading-tight"
          style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--deep-wine)' }}
        >
          You’re still my<br />favourite notification
        </h2>

        <div
          className="paper-texture relative w-[min(72vw,250px)] rounded-[30px] border-[5px] p-3"
          style={{
            background: 'linear-gradient(155deg, #fffdf8, #efe4d9)',
            borderColor: '#53423c',
            boxShadow: '0 15px 28px rgba(51, 40, 35, .22)',
            minHeight: 310,
          }}
        >
          <div className="mx-auto mb-4 h-3 w-16 rounded-full bg-[#53423c]" />
          <div className="flex items-center justify-between px-1 text-[10px] text-[#584a43]">
            <span>♡ Gigi’s scrapbook</span>
            <Smartphone size={12} />
          </div>
          <p
            className="mt-5 text-center text-5xl"
            style={{ fontFamily: 'var(--font-serif)', color: '#503b42' }}
          >
            11:11
          </p>
          <p className="mb-5 text-center text-[11px] text-[#826f64]">make a little wish</p>

          <AnimatePresence mode="wait">
            {noteOpen ? (
              <motion.div
                key="note"
                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                className="paper-texture rounded-xl p-3"
                style={{ background: '#fffaf3', boxShadow: '0 3px 10px rgba(60,48,45,.12)' }}
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[#573b45]">
                  <Heart size={15} fill="#c85e6e" stroke="#c85e6e" />
                  A note from Shikhu
                </div>
                <p
                  className="mt-1 text-sm leading-snug text-[#594c44]"
                  style={{ fontFamily: 'var(--font-handwritten)' }}
                >
                  Gigi, you make every ordinary day feel special. ♡
                </p>
              </motion.div>
            ) : (
              <motion.button
                key="prompt"
                onClick={() => setNoteOpen(true)}
                whileTap={{ scale: 0.97 }}
                className="flex w-full items-center gap-2 rounded-xl p-3 text-left"
                style={{
                  border: '1px solid rgba(109,59,76,.12)',
                  background: 'rgba(255,250,243,.86)',
                  color: '#594c44',
                }}
                aria-label="Open a love note from Shikhu"
              >
                <MessageCircle size={17} className="text-[#bd5b69]" />
                <span className="text-xs">A little note is waiting…</span>
                <Heart size={13} className="ml-auto text-[#bd5b69]" />
              </motion.button>
            )}
          </AnimatePresence>

          <div className="absolute bottom-3 left-1/2 h-1 w-16 -translate-x-1/2 rounded-full bg-[#6a5a52]" />
        </div>

        <p
          className="mt-4 flex items-center gap-1 text-sm"
          style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
        >
          <Sparkles size={13} /> tap the notification, Gigi <Heart size={12} fill="currentColor" />
        </p>
      </motion.div>
    </div>
  );
}
