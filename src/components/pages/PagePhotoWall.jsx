import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, Shuffle, Sparkles } from 'lucide-react';
import Photo from '../Photo';
import { getMemoriesByChapter } from '../../data/memories';

const photosPerSet = 6;

const layoutPatterns = [
  { rotation: -2, layout: 'polaroid', ratio: '3/4' },
  { rotation: 2.5, layout: 'tape', ratio: '4/3' },
  { rotation: -1.5, layout: 'polaroid', ratio: '1/1' },
  { rotation: 3, layout: 'pinned', ratio: '3/4' },
  { rotation: -3, layout: 'filmstrip', ratio: '4/3' },
  { rotation: 1.5, layout: 'stamp', ratio: '1/1' },
];

export default function PagePhotoWall({ onPhotoClick }) {
  const photos = getMemoriesByChapter('photo-wall');
  const [setIndex, setSetIndex] = useState(0);
  const setCount = Math.ceil(photos.length / photosPerSet);
  const firstPhotoIndex = setIndex * photosPerSet;
  const visiblePhotos = photos.slice(firstPhotoIndex, firstPhotoIndex + photosPerSet);

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="relative min-h-full px-3 py-5 sm:px-6 sm:py-7"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div className="mb-4 text-center">
          <div className="mb-1 inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--soft-brown)]">
            <Sparkles size={11} className="text-[var(--dusty-rose)]" />
            <span>Chapter Eleven</span>
            <Sparkles size={11} className="text-[var(--dusty-rose)]" />
          </div>
          <h2
            className="mb-1 text-2xl sm:text-3xl"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
          >
            If I Could Keep Every Moment...
          </h2>
          <p
            className="text-xs sm:text-sm"
            style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
          >
            Every little memory, tucked into its own album spread ♡
          </p>
        </motion.div>

        <div
          className="paper-texture mx-auto mb-4 flex max-w-sm items-center justify-between rounded-full border border-[#c89d56]/25 bg-[#fffaf1]/75 px-3 py-1.5"
          aria-live="polite"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-[#8b7567]">
            Photos {String(firstPhotoIndex + 1).padStart(2, '0')}–{String(Math.min(firstPhotoIndex + photosPerSet, photos.length)).padStart(2, '0')}
          </span>
          <span className="text-xs font-semibold text-[#6d3b4c]">
            {String(setIndex + 1).padStart(2, '0')} <span className="font-normal text-[#8b7567]">/ {String(setCount).padStart(2, '0')}</span>
          </span>
        </div>

        <motion.div
          key={setIndex}
          className="mx-auto grid max-w-sm grid-cols-2 items-start gap-x-3 gap-y-4 sm:grid-cols-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {visiblePhotos.map((photo, i) => {
            const photoIndex = firstPhotoIndex + i;
            const pattern = layoutPatterns[photoIndex % layoutPatterns.length];
            return (
              <div key={photo.id} className="min-w-0">
                <Photo
                  src={photo.image}
                  caption={photo.caption}
                  date={photo.date}
                  rotation={pattern.rotation}
                  layout={pattern.layout}
                  aspectRatio={pattern.ratio}
                  showCaption={true}
                  showDate={true}
                  onClick={() => onPhotoClick(photos, photoIndex)}
                />
              </div>
            );
          })}
        </motion.div>

        <button
          type="button"
          onClick={() => {
            const photoIndex = Math.floor(Math.random() * photos.length);
            setSetIndex(Math.floor(photoIndex / photosPerSet));
            onPhotoClick(photos, photoIndex);
          }}
          className="mx-auto mt-4 flex min-h-11 items-center gap-2 rounded-full border border-[#c89d56]/45 bg-gradient-to-r from-[#fff7e8] to-[#f7e5e5] px-5 text-sm font-medium text-[#6d3b4c] shadow-[0_5px_14px_rgba(109,59,76,0.12)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(109,59,76,0.18)] active:translate-y-0"
          aria-label="Surprise me with a random photo"
        >
          <Shuffle size={15} />
          Surprise me with a memory
          <Sparkles size={14} className="text-[#b8874b]" />
        </button>

        <div className="mx-auto mt-5 flex max-w-sm items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSetIndex((current) => Math.max(0, current - 1))}
            disabled={setIndex === 0}
            className="inline-flex min-h-10 items-center gap-1 rounded-full border border-[#b99479]/35 bg-[#fffaf1] px-3 text-xs font-medium text-[#6d3b4c] shadow-sm transition enabled:hover:bg-[#f7eadb] disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Show previous photo set"
          >
            <ChevronLeft size={15} /> Previous
          </button>
          <span className="text-center text-xs text-[#8b7567]">
            {photos.length} little moments
          </span>
          <button
            type="button"
            onClick={() => setSetIndex((current) => Math.min(setCount - 1, current + 1))}
            disabled={setIndex >= setCount - 1}
            className="inline-flex min-h-10 items-center gap-1 rounded-full border border-[#b99479]/35 bg-[#fffaf1] px-3 text-xs font-medium text-[#6d3b4c] shadow-sm transition enabled:hover:bg-[#f7eadb] disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Show next photo set"
          >
            Next <ChevronRight size={15} />
          </button>
        </div>

        <div className="mb-4 mt-5 text-center opacity-70">
          <p
            className="inline-flex items-center gap-1.5 text-sm"
            style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
          >
            <Heart size={12} className="text-[var(--dusty-rose)]" fill="currentColor" />
            Still saving room for a million more with you ♡
          </p>
        </div>
      </motion.div>
    </div>
  );
}
