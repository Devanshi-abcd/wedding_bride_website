import { useEffect } from 'react';

/** Stops the page behind an overlay from scrolling, without a scrollbar jump. */
export function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    root.classList.add('is-locked');
    document.body.style.paddingRight = gap ? `${gap}px` : '';
    return () => {
      root.classList.remove('is-locked');
      document.body.style.paddingRight = '';
    };
  }, [locked]);
}
