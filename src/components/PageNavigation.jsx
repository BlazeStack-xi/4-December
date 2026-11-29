import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, List, House, Volume2, VolumeX } from 'lucide-react';
import chapters from '../data/chapters';

export default function PageNavigation({
  currentPage,
  totalPages,
  isDesktop,
  onPrev,
  onNext,
  onGoToPage,
  onOpenChapters,
  onGoCover,
  soundEnabled,
  onToggleSound,
  isFirstPage,
  isLastPage,
}) {
  const chapter = chapters[currentPage + 1] || chapters[1];
  const spread = isDesktop ? Math.floor(currentPage / 2) + 1 : currentPage + 1;
  const spreadCount = isDesktop ? Math.ceil(totalPages / 2) : totalPages;
  const progress = spreadCount > 1 ? ((spread - 1) / (spreadCount - 1)) * 100 : 100;

  return (
    <>
      <header className="new-book-header paper-texture">
        <motion.button
          className="new-nav-action"
          onClick={onOpenChapters}
          whileTap={{ scale: 0.94 }}
          aria-label="Open chapters"
        >
          <List size={16} />
          <span>Index</span>
        </motion.button>

        <div className="new-chapter-name">
          <span>{String(chapter.number).padStart(2, '0')}</span>
          <div>
            <small>Now reading</small>
            <strong>{chapter.title}</strong>
          </div>
        </div>

        <div className="new-header-right">
          <motion.button
            className="new-icon-action"
            onClick={onToggleSound}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle page sound"
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </motion.button>
          <motion.button
            className="new-icon-action"
            onClick={onGoCover}
            whileTap={{ scale: 0.9 }}
            aria-label="Return to cover"
          >
            <House size={15} />
          </motion.button>
        </div>
      </header>

      <nav className="new-page-controls" aria-label="Page navigation">
        <motion.button
          className="new-turn-button paper-texture"
          onClick={onPrev}
          disabled={isFirstPage}
          whileHover={!isFirstPage ? { x: -4 } : {}}
          whileTap={!isFirstPage ? { scale: 0.92 } : {}}
          aria-label="Previous page"
        >
          <ChevronLeft size={21} />
        </motion.button>

        <motion.button
          className="new-turn-button paper-texture"
          onClick={onNext}
          disabled={isLastPage}
          whileHover={!isLastPage ? { x: 4 } : {}}
          whileTap={!isLastPage ? { scale: 0.92 } : {}}
          aria-label="Next page"
        >
          <ChevronRight size={21} />
        </motion.button>
      </nav>

      <div className="new-progress">
        <span>{String(spread).padStart(2, '0')}</span>
        <div>
          <motion.i
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <span>{String(spreadCount).padStart(2, '0')}</span>
      </div>

      <div className="new-quick-dots" aria-label="Page selector">
        {Array.from({ length: spreadCount }).map((_, i) => (
          <button
            key={i}
            className={i === spread - 1 ? 'active' : ''}
            onClick={() => onGoToPage(isDesktop ? i * 2 : i)}
            aria-label={`Go to page ${i + 1}`}
          />
        ))}
      </div>
    </>
  );
}
