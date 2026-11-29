import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import Photo from '../Photo';
import { getMemoriesByChapter } from '../../data/memories';

export default function PageFirstKiss({ onPhotoClick }) {
  const photos = getMemoriesByChapter('first-kiss');

  return (
    <div className="mobile-page scrapbook-page paper-texture">
      <motion.div
        className="relative z-10 min-h-full px-4 py-3 sm:px-8 sm:py-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="mb-5 text-center">
          <Sparkles size={16} className="mx-auto mb-2 text-[#b8874b]" />
          <p
            className="mb-1 text-[10px] uppercase tracking-[0.22em]"
            style={{ color: 'var(--soft-brown)' }}
          >
            a moment kept close
          </p>
          <h2
            className="text-2xl sm:text-3xl"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--deep-wine)' }}
          >
            Our first kiss
          </h2>
          <p
            className="mt-1 text-sm"
            style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--soft-brown)' }}
          >
            Some memories don&apos;t need a date.
          </p>
        </div>

        <div className="mx-auto grid w-full max-w-sm grid-cols-2 items-start gap-3">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              className="col-span-1 w-full"
              initial={{ opacity: 0, scale: 0.96, rotate: index === 0 ? -2 : 2 }}
              animate={{ opacity: 1, scale: 1, rotate: index === 0 ? -2 : 2 }}
              transition={{ delay: index * 0.12 }}
            >
              <Photo
                src={photo.image}
                alt={photo.description}
                caption={photo.caption}
                showDate={false}
                layout={index === 0 ? 'polaroid' : 'pinned'}
                aspectRatio="natural"
                maxHeight="180px"
                onClick={() => onPhotoClick(photos, index)}
              />
            </motion.div>
          ))}
        </div>

        <p
          className="mx-auto mt-5 flex max-w-xs items-center justify-center gap-2 text-center text-lg"
          style={{ fontFamily: 'var(--font-handwritten)', color: 'var(--deep-wine)' }}
        >
          <Heart size={15} fill="currentColor" />
          I keep that little moment with me.
          <Heart size={15} fill="currentColor" />
        </p>
      </motion.div>
    </div>
  );
}
