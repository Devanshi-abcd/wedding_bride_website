import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { wedding } from '../../data/weddingData.js';
import { Lotus } from '../ui/Ornaments.jsx';
import foilSrc from '../../assets/art/foil.webp';
import bougainvillea from '../../assets/art/bougainvillea.webp';

const COLS = 30;
const ROWS = 20;
const CLEAR_AT = 0.5;
const LINGER = 2600;

export default function ScratchCard({ onDone }) {
  const [revealed, setRevealed] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!revealed) return undefined;
    const t = setTimeout(onDone, reduced ? 1800 : LINGER);
    return () => clearTimeout(t);
  }, [revealed, reduced, onDone]);

  return (
    <motion.div
      className="absolute inset-0 grid place-items-center p-4"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <div className="scratch-card">
        <span className="card-face-rule" />
        <div className="scratch-card-bloom"><img src={bougainvillea} alt="" /></div>
        <Lotus className="mx-auto w-11 text-gold" />
        <h1 className="mx-auto mt-4 max-w-[15ch] font-serif text-[clamp(1.6rem,7.4vw,2.35rem)] italic leading-[1.15] text-olive">
          {wedding.opening.scratchTitle}
        </h1>

        <div className="scratch-area">
          <motion.div className="scratch-under" animate={{ scale: revealed ? 1 : 0.96 }} transition={{ duration: 1.1, ease: [0.22, 0.61, 0.36, 1] }}>
            <p className="font-script text-[13cqw] leading-none text-olive">
              {wedding.couple.bride.first} <span className="text-gold">&amp;</span> {wedding.couple.groom.first}
            </p>
            <p className="mt-[5cqw] font-caps text-[4.7cqw] tracking-[0.1em] text-brown">{wedding.dates}</p>
            <p className="mt-[3.500cqw] font-serif text-[6cqw] italic text-rose-deep">{wedding.opening.revealed}</p>
          </motion.div>
          <Foil revealed={revealed} onReveal={() => setRevealed(true)} />
        </div>

        <motion.button
          type="button"
          className="scratch-skip"
          onClick={() => setRevealed(true)}
          animate={{ opacity: revealed ? 0 : 1 }}
          disabled={revealed}
        >
          {wedding.opening.scratchHint}
        </motion.button>
        <p className="sr-only" role="status">
          {revealed ? `${wedding.opening.revealed}: ${wedding.dates}` : ''}
        </p>
      </div>
    </motion.div>
  );
}

/**
 * Gold foil on canvas. Progress is tracked on a coarse grid rather than by
 * reading pixels back, which keeps scratching smooth on mid-range phones.
 */
function Foil({ revealed, onReveal }) {
  const canvasRef = useRef(null);
  const s = useRef({ last: null, cells: new Set(), done: false, w: 0, h: 0 });

  const paint = useCallback((img) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || (w === s.current.w && h === s.current.h)) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    Object.assign(s.current, { w, h, last: null });
    s.current.cells.clear();
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = '#C4A46E';
    ctx.fillRect(0, 0, w, h);
    if (img) {
      const k = Math.max(w / img.width, h / img.height);
      ctx.drawImage(img, (w - img.width * k) / 2, (h - img.height * k) / 2, img.width * k, img.height * k);
    }
    // engraved double border and lotus medallion
    ctx.lineWidth = 1;
    [['rgba(92,66,28,.5)', 0.8], ['rgba(255,246,218,.75)', 0]].forEach(([colour, o]) => {
      ctx.strokeStyle = colour;
      ctx.strokeRect(9 + o, 9 + o, w - 18, h - 18);
      ctx.strokeRect(14 + o, 14 + o, w - 28, h - 28);
      ctx.save();
      ctx.translate(w / 2 + o, h / 2 + o);
      const r = Math.min(w, h) * 0.27;
      ctx.lineWidth = 1.4;
      for (let ring = 0; ring < 2; ring += 1) {
        const n = ring ? 8 : 16;
        const R = ring ? r * 0.62 : r;
        for (let i = 0; i < n; i += 1) {
          ctx.save();
          ctx.rotate((i / n) * Math.PI * 2);
          ctx.beginPath();
          ctx.moveTo(0, -R * 0.38);
          ctx.bezierCurveTo(R * 0.26, -R * 0.6, R * 0.2, -R * 0.86, 0, -R);
          ctx.bezierCurveTo(-R * 0.2, -R * 0.86, -R * 0.26, -R * 0.6, 0, -R * 0.38);
          ctx.stroke();
          ctx.restore();
        }
      }
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });
  }, []);

  useEffect(() => {
    let ro;
    let cancelled = false;
    const start = (img) => {
      if (cancelled) return;
      ro = new ResizeObserver(() => !s.current.done && paint(img));
      ro.observe(canvasRef.current);
      paint(img);
    };
    const img = new Image();
    img.onload = () => start(img);
    img.onerror = () => start(null);
    img.src = foilSrc;
    return () => {
      cancelled = true;
      ro?.disconnect();
      s.current.w = 0;
    };
  }, [paint]);

  const scratch = (x, y) => {
    const st = s.current;
    const ctx = canvasRef.current.getContext('2d');
    // Generous brush: a thumb should uncover the card in a few easy strokes.
    const r = Math.max(22, st.w * 0.075);
    const from = st.last || { x, y };
    const dist = Math.hypot(x - from.x, y - from.y);
    const steps = Math.max(1, Math.ceil(dist / (r * 0.28)));
    ctx.globalCompositeOperation = 'destination-out';
    for (let i = 1; i <= steps; i += 1) {
      const px = from.x + ((x - from.x) * i) / steps;
      const py = from.y + ((y - from.y) * i) / steps;
      ctx.beginPath();
      ctx.arc(px, py, r * (0.84 + Math.random() * 0.12), 0, Math.PI * 2);
      ctx.fill();
      // ragged edge, like foil lifting in flecks
      for (let k = 0; k < 7; k += 1) {
        const a = Math.random() * Math.PI * 2;
        const d = r * (0.86 + Math.random() * 0.3);
        ctx.beginPath();
        ctx.arc(px + Math.cos(a) * d, py + Math.sin(a) * d, 0.8 + Math.random() * 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
      const cw = st.w / COLS;
      const ch = st.h / ROWS;
      for (let cy = Math.max(0, Math.floor((py - r) / ch)); cy <= Math.min(ROWS - 1, Math.floor((py + r) / ch)); cy += 1) {
        for (let cx = Math.max(0, Math.floor((px - r) / cw)); cx <= Math.min(COLS - 1, Math.floor((px + r) / cw)); cx += 1) {
          if (Math.hypot((cx + 0.5) * cw - px, (cy + 0.5) * ch - py) < r * 0.9) st.cells.add(cy * COLS + cx);
        }
      }
    }
    st.last = { x, y };
    if (!st.done && st.cells.size / (COLS * ROWS) >= CLEAR_AT) {
      st.done = true;
      onReveal();
    }
  };

  const at = (e) => {
    const box = canvasRef.current.getBoundingClientRect();
    return [((e.clientX - box.left) * s.current.w) / box.width, ((e.clientY - box.top) * s.current.h) / box.height];
  };

  return (
    <canvas
      ref={canvasRef}
      className="scratch-canvas"
      data-revealed={revealed}
      aria-hidden="true"
      onPointerDown={(e) => {
        if (s.current.done || !s.current.w) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        s.current.last = null;
        scratch(...at(e));
      }}
      onPointerMove={(e) => {
        if (s.current.done || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const moves = e.nativeEvent.getCoalescedEvents?.() ?? [];
        (moves.length ? moves : [e]).forEach((m) => !s.current.done && scratch(...at(m)));
      }}
      onPointerUp={() => { s.current.last = null; }}
      onPointerCancel={() => { s.current.last = null; }}
    />
  );
}
