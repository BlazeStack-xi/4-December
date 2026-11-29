import { useState, useCallback, useEffect } from 'react';

export default function useBookNavigation(totalPages, isDesktop = false) {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);

  const step = isDesktop ? 2 : 1;

  // Normalize currentPage to even index on desktop spreads
  useEffect(() => {
    if (isDesktop && currentPage % 2 !== 0) {
      setCurrentPage(prev => Math.max(0, prev - 1));
    }
  }, [isDesktop, currentPage]);

  const goToPage = useCallback((page) => {
    if (page < 0 || page >= totalPages) return;
    const target = isDesktop ? page - (page % 2) : page;
    setDirection(target >= currentPage ? 1 : -1);
    setCurrentPage(target);
  }, [currentPage, totalPages, isDesktop]);

  const nextPage = useCallback(() => {
    if (currentPage + step < totalPages) {
      setDirection(1);
      setCurrentPage(prev => Math.min(totalPages - (isDesktop ? 2 : 1), prev + step));
    }
  }, [currentPage, step, totalPages, isDesktop]);

  const prevPage = useCallback(() => {
    if (currentPage > 0) {
      setDirection(-1);
      setCurrentPage(prev => Math.max(0, prev - step));
    }
  }, [currentPage, step]);

  return {
    currentPage,
    direction,
    goToPage,
    nextPage,
    prevPage,
    isFirstPage: currentPage === 0,
    isLastPage: isDesktop ? currentPage >= totalPages - 2 : currentPage >= totalPages - 1,
    totalPages,
    step,
  };
}
