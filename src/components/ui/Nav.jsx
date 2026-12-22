import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { wedding } from '../../data/weddingData.js';
import { useScrollLock } from '../../hooks/useScrollLock.js';
import { Divider } from './Ornaments.jsx';
import { ease } from './Reveal.jsx';

export default function Nav({ visible }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const toggle = useRef(null);
  const { scrollY } = useScroll();
  useScrollLock(open);

  // Steps out of the way while reading down; returns on the way up.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const dy = y - (scrollY.getPrevious() ?? 0);
    setAtTop(y < 40);
    if (y < 120 || dy < -4) setHidden(false);
    else if (dy > 4) setHidden(true);
  });

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    // Wait a frame so the scroll lock is released first.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById(id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    }));
  };

  const monogram = `${wedding.couple.bride.first[0]} & ${wedding.couple.groom.first[0]}`;

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${atTop || open ? '' : 'nav-paper'}`}
        initial={false}
        animate={{ y: visible && (!hidden || open) ? 0 : '-110%' }}
        transition={{ duration: 0.5, ease }}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:h-[4.5rem] lg:px-10" aria-label="Main">
          <a href="#top" onClick={(e) => go(e, 'top')} className="flex h-12 items-center font-script text-[1.75rem] text-olive" aria-label="Back to the top">
            {monogram}
          </a>
          <ul className="hidden items-center gap-9 md:flex">
            {wedding.nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={(e) => go(e, n.id)} className="nav-link">{n.label}</a>
              </li>
            ))}
          </ul>
          <button
            ref={toggle}
            type="button"
            className="-mr-3 grid size-12 place-items-center text-olive md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X strokeWidth={1.25} /> : <Menu strokeWidth={1.25} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="paper fixed inset-0 z-30 flex flex-col items-center justify-center md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Divider />
            <ul className="my-6 text-center">
              {wedding.nav.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease }}>
                  <a href={`#${n.id}`} onClick={(e) => go(e, n.id)} className="block px-10 py-3 font-serif text-4xl text-olive">{n.label}</a>
                </motion.li>
              ))}
            </ul>
            <Divider className="rotate-180" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
