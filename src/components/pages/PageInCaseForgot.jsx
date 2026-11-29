import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import Photo from '../Photo';
import { getMemoriesByChapter } from '../../data/memories';

const reminders = Array.from({ length: 36 }, (_, index) => index);

export default function PageInCaseForgot({ onPhotoClick }) {
  const photos = getMemoriesByChapter('first-memories');
  const photo = photos[2];

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="relative z-10 min-h-full px-4 py-7 sm:px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div
          className="absolute inset-3 grid grid-cols-4 content-between gap-y-2 overflow-hidden opacity-70 pointer-events-none"
          aria-hidden="true"
        >
          {reminders.map((item) => (
            <span
              key={item}
              className="flex items-center justify-center gap-1 text-[11px] sm:text-xs"
              style={{
                color: item % 3 === 0 ? '#b54a55' : '#65564c',
                fontFamily: 'var(--font-handwritten)',
                transform: `rotate(${item % 2 ? -3 : 2}deg)`,
              }}
            >
              I <Heart size={10} fill="currentColor" /> YOU
            </span>
          ))}
        </div>

        <div className="relative z-10 flex min-h-[430px] flex-col items-center justify-center">
          <div
            className="paper-texture px-4 py-2 mb-5"
            style={{
              background: '#fffaf1',
              boxShadow: '0 3px 8px rgba(45, 37, 31, .12)',
              transform: 'rotate(-1deg)',
            }}
          >
            <h2
              className="text-center text-xl sm:text-2xl font-bold tracking-wide"
              style={{ fontFamily: 'var(--font-handwritten)', color: '#302c29' }}
            >
              IN CASE YOU FORGOT...
            </h2>
          </div>

          {photo && (
            <motion.div
              className="paper-texture relative w-full max-w-[270px] bg-white p-2 pb-6"
              style={{ boxShadow: '0 12px 24px rgba(45, 37, 31, .22)', rotate: 1.5 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
            >
              <div className="absolute -top-3 left-1/2 z-20 h-6 w-16 -translate-x-1/2 rotate-2 bg-[#ead4a6]/80" />
              <Photo
                src={photo.image}
                caption={photo.caption}
                alt={photo.description}
                layout="polaroid"
                aspectRatio="4/3"
                showCaption={false}
                showDate={false}
                onClick={() => onPhotoClick(photos, photos.indexOf(photo))}
              />
              <p
                className="pt-2 text-center text-lg"
                style={{ fontFamily: 'var(--font-handwritten)', color: '#55463d' }}
              >
                you are so, so loved
              </p>
            </motion.div>
          )}

          <div
            className="mt-4 max-w-xs px-3 py-2 text-center"
            style={{
              fontFamily: 'var(--font-handwritten)',
              color: 'var(--deep-wine)',
              background: 'rgba(255, 250, 241, .95)',
              boxShadow: '0 4px 10px rgba(45, 37, 31, .12)',
              transform: 'rotate(-1deg)',
            }}
          >
            <p className="text-xl leading-snug">
              You are my favourite person, my safest place, and my favourite hello.
            </p>
            <span className="mt-1 inline-flex items-center gap-1 text-sm text-[var(--soft-brown)]">
              Always yours, Shikhu <Sparkles size={13} />
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
