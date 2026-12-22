import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useScrollLock } from '../../hooks/useScrollLock.js';
import { ease } from './Reveal.jsx';

const slide = {
  enter: (d) => ({ opacity: 0, x: d * 70 }),
  center: { opacity: 1, x: 0 },
  exit: (d) => ({ opacity: 0, x: d * -70 }),
};

export default function Lightbox({ items, start, onClose }) {
  const [[index, dir], setView] = useState([start, 0]);
  const dialog = useRef(null);
  useScrollLock(true);

  const step = useCallback((d) => setView(([i]) => [(i + d + items.length) % items.length, d]), [items.length]);

  useEffect(() => {
    const opener = document.activeElement;
    dialog.current?.querySelector('button')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Tab') {
        const all = [...dialog.current.querySelectorAll('button')];
        const at = all.indexOf(document.activeElement);
        e.preventDefault();
        all[(at + (e.shiftKey ? -1 : 1) + all.length) % all.length].focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, [onClose, step]);

  const item = items[index];

  return createPortal(
    <motion.div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label="Gallery"
      className="paper fixed inset-0 z-50 touch-none overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <button type="button" onClick={onClose} className="round-btn absolute right-3 top-3 z-10" aria-label="Close gallery"><X strokeWidth={1.25} /></button>
      <AnimatePresence initial={false} custom={dir}>
        <motion.div
          key={index}
          custom={dir}
          variants={slide}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.5, ease }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.35}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60 || info.velocity.x < -450) step(1);
            else if (info.offset.x > 60 || info.velocity.x > 450) step(-1);
          }}
          className="absolute inset-0 grid cursor-grab place-items-center px-4 pb-24 pt-16 active:cursor-grabbing md:px-24 md:py-16"
        >
          <img src={item.src} alt={item.alt} width={item.width} height={item.height} draggable={false} className="lightbox-img" />
        </motion.div>
      </AnimatePresence>
      <button type="button" onClick={() => step(-1)} className="round-btn absolute bottom-5 left-[calc(50%-5.5rem)] md:bottom-auto md:left-6 md:top-1/2 md:-translate-y-1/2" aria-label="Previous image"><ChevronLeft strokeWidth={1.25} /></button>
      <p className="absolute bottom-5 left-1/2 flex h-12 -translate-x-1/2 items-center font-serif text-lg text-brown" aria-live="polite">{index + 1} / {items.length}</p>
      <button type="button" onClick={() => step(1)} className="round-btn absolute bottom-5 right-[calc(50%-5.5rem)] md:bottom-auto md:right-6 md:top-1/2 md:-translate-y-1/2" aria-label="Next image"><ChevronRight strokeWidth={1.25} /></button>
    </motion.div>,
    document.body,
  );
}
