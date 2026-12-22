import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { wedding } from '../../data/weddingData.js';
import { Lotus } from '../ui/Ornaments.jsx';
import CardFace from './CardFace.jsx';
import seal from '../../assets/art/seal.webp';

/*
 * sealed → pressed → cracked → open → rising → forward
 * Each beat overlaps the last one a little so it reads as a single gesture.
 */
const BEATS = [
  ['pressed', 0],
  ['cracked', 260],
  ['open', 720],
  ['rising', 1650],
  ['forward', 2850],
];
const DONE_AT = 3900;
const ORDER = ['sealed', ...BEATS.map(([name]) => name)];

const paperEase = [0.45, 0.05, 0.2, 1];

export default function Envelope({ onOpened }) {
  const [stage, setStage] = useState('sealed');
  const timers = useRef([]);
  const reduced = useReducedMotion();
  const past = (name) => ORDER.indexOf(stage) >= ORDER.indexOf(name);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (stage !== 'sealed') return;
    if (reduced) {
      onOpened();
      return;
    }
    timers.current = BEATS.map(([name, at]) => setTimeout(() => setStage(name), at));
    timers.current.push(setTimeout(onOpened, DONE_AT));
  };

  const half = (side) => ({
    animate: past('cracked')
      ? { x: side * 26, y: 46, rotate: side * 16, opacity: 0 }
      : { x: 0, y: 0, rotate: 0, opacity: 1 },
    transition: { duration: 0.85, ease: [0.4, 0, 0.7, 1], opacity: { duration: 0.5, delay: 0.32 } },
  });

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="envelope"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: past('open') ? '16%' : 0 }}
        transition={{ duration: 1.1, ease: paperEase }}
      >
        <motion.div className="env-fade" animate={{ opacity: past('forward') ? 0 : 1 }} transition={{ duration: 0.75 }}>
          <div className="env-shadow" />
          <div className="env-back" />
        </motion.div>

        {/* The invitation. It slides up from behind the pocket, then comes towards you. */}
        <motion.div
          className="env-card"
          style={{ zIndex: 2 }}
          initial={false}
          animate={
            past('forward')
              ? { y: '-14%', scale: 1.3, opacity: 1 }
              : past('rising')
                ? { y: '-58%', scale: 1, opacity: 1 }
                : { y: '0%', scale: 0.98, opacity: past('open') ? 1 : 0 }
          }
          transition={{ duration: 1.15, ease: paperEase, opacity: { duration: 0.01 } }}
        >
          <CardFace />
        </motion.div>

        {/* The envelope drops away beneath the card, so the card never has to pass through it. */}
        <motion.div className="env-fade" style={{ zIndex: 3 }} animate={past('forward') ? { opacity: 0, y: '75%' } : { opacity: 1, y: '0%' }} transition={{ duration: 0.7, ease: [0.5, 0, 0.75, 0.6] }}>
          <Pocket />
        </motion.div>

        {/* Fade on the wrapper: opacity on the 3D element itself would flatten it. */}
        <motion.div
          className="env-fade env-stage"
          style={{ zIndex: past('rising') ? 1 : 4 }}
          animate={{ opacity: past('forward') ? 0 : 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="env-flap"
            initial={false}
            animate={{ rotateX: past('open') ? 180 : 0 }}
            transition={{ duration: 1.05, ease: paperEase }}
          >
            <div className="env-flap-face"><FlapArt /></div>
            <div className="env-flap-face env-flap-face--inside"><LinerArt /></div>
          </motion.div>
        </motion.div>

        <motion.div
          className="env-seal"
          animate={{ scale: past('pressed') && !past('cracked') ? 0.92 : 1 }}
          transition={{ duration: 0.22 }}
        >
          <motion.img src={seal} alt="" className="env-seal-half" style={{ clipPath: 'polygon(0 0, 47% 0, 54% 22%, 45% 41%, 55% 60%, 47% 79%, 52% 100%, 0 100%)' }} initial={false} {...half(-1)} />
          <motion.img src={seal} alt="" className="env-seal-half" style={{ clipPath: 'polygon(47% 0, 100% 0, 100% 100%, 52% 100%, 47% 79%, 55% 60%, 45% 41%, 54% 22%)' }} initial={false} {...half(1)} />
        </motion.div>

        <button type="button" className="env-hit" onClick={open} disabled={stage !== 'sealed'}>
          <span className="sr-only">
            {wedding.opening.label}, {wedding.couple.bride.first} and {wedding.couple.groom.first}. {wedding.opening.hint}
          </span>
        </button>
      </motion.div>

      <motion.p
        className="env-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: stage === 'sealed' ? 1 : 0 }}
        transition={{ duration: 0.5, delay: stage === 'sealed' ? 1.1 : 0 }}
        aria-hidden="true"
      >
        {wedding.opening.hint}
      </motion.p>
    </motion.div>
  );
}

/** Front of the envelope: two side folds under one bottom fold. 600 × 400 units. */
function Pocket() {
  return (
    <>
      <svg viewBox="0 0 600 400" className="absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <linearGradient id="fold-l" x1="0" x2="1"><stop offset="0" stopColor="#EFE1CC" /><stop offset="1" stopColor="#E3D0B3" /></linearGradient>
          <linearGradient id="fold-r" x1="1" x2="0"><stop offset="0" stopColor="#EDDFC9" /><stop offset="1" stopColor="#E0CCAE" /></linearGradient>
          <linearGradient id="fold-b" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#F3E8D7" /><stop offset="1" stopColor="#EBDCC4" /></linearGradient>
          <filter id="fold-shade" x="-10%" y="-20%" width="120%" height="130%"><feDropShadow dx="0" dy="-2" stdDeviation="4" floodColor="#79634B" floodOpacity=".32" /></filter>
          <clipPath id="env-body"><rect width="600" height="400" rx="5" /></clipPath>
        </defs>
        <g clipPath="url(#env-body)">
          <path d="M0 0L304 214L0 400Z" fill="url(#fold-l)" />
          <path d="M600 0L296 214L600 400Z" fill="url(#fold-r)" />
          <path d="M0 0L304 214M600 0L296 214" stroke="#C9AE7C" strokeOpacity=".7" />
          <path d="M-6 406L278 196Q300 181 322 196L606 406Z" fill="url(#fold-b)" filter="url(#fold-shade)" />
          <path d="M22 392L284 206Q300 195 316 206L578 392Z" fill="none" stroke="#A88750" strokeWidth="1.3" />
          <path d="M42 387L287 214Q300 205 313 214L558 387Z" fill="none" stroke="#A88750" strokeOpacity=".5" strokeWidth=".8" />
        </g>
        <rect x=".5" y=".5" width="599" height="399" rx="5" fill="none" stroke="#C2A673" />
      </svg>
      <div className="env-grain" />
      <p className="env-label">
        <Lotus className="mx-auto mb-[1.8cqw] w-[6cqw] text-gold" />
        {wedding.opening.label}
      </p>
    </>
  );
}

const FLAP = 'M0 0H600L324 243Q300 262 276 243Z';

function FlapArt() {
  return (
    <svg viewBox="0 0 600 266" className="size-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="flap-out" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6ECDC" /><stop offset="1" stopColor="#EADABF" /></linearGradient>
        <filter id="flap-shade" x="-5%" y="-5%" width="110%" height="125%"><feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#5d4a33" floodOpacity=".34" /></filter>
      </defs>
      <path d={FLAP} fill="url(#flap-out)" filter="url(#flap-shade)" />
      <path d="M34 11H566L318 230Q300 244 282 230Z" fill="none" stroke="#A88750" strokeWidth="1.3" />
      <path d="M56 19H544L315 221Q300 233 285 221Z" fill="none" stroke="#A88750" strokeOpacity=".5" strokeWidth=".8" />
      {/* a small trailing vine on each side of the seal */}
      {[1, -1].map((s) => (
        <g key={s} transform={`translate(300 74) scale(${s} 1)`} fill="none" stroke="#A88750" strokeWidth="1.1" strokeLinecap="round">
          <path d="M14 0C48 -22 72 20 108 -4C132 -20 152 -14 168 -26" />
          {[[34, -7, -50], [62, 3, 40], [88, 4, -40], [118, -10, 48], [142, -16, -46]].map(([x, y, r]) => (
            <path key={x} d="M0 0C4 -9 14 -9 18 0C14 7 4 7 0 0Z" transform={`translate(${x} ${y}) rotate(${r})`} fill="#C9AE7C" fillOpacity=".3" />
          ))}
          <circle cx="172" cy="-28" r="3" />
        </g>
      ))}
      <g transform="translate(276 44)" className="text-gold"><Lotus width="48" height="30" /></g>
    </svg>
  );
}

/** Blush floral liner on the inside of the flap. */
function LinerArt() {
  const blooms = [];
  for (let row = 0; row < 6; row += 1) {
    for (let col = 0; col < 13; col += 1) blooms.push([col * 50 + (row % 2 ? 25 : 0), row * 44 + 18]);
  }
  return (
    <svg viewBox="0 0 600 266" className="size-full" aria-hidden="true">
      <defs><clipPath id="liner-clip"><path d="M26 8H574L320 232Q300 247 280 232Z" /></clipPath></defs>
      <path d={FLAP} fill="#EFE2CE" />
      <g clipPath="url(#liner-clip)">
        <rect width="600" height="266" fill="#DDB2AB" />
        {blooms.map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <path key={a} d="M0 0C-6 -5 -5 -12 0 -13C5 -12 6 -5 0 0Z" transform={`rotate(${a})`} fill="#F3E0D6" stroke="#B87979" strokeWidth=".6" />
            ))}
            <circle r="2" fill="#A88750" />
            <path d="M17 15C22 11 28 13 30 18C25 21 19 20 17 15Z" fill="#9BA58A" opacity=".85" />
          </g>
        ))}
      </g>
      <path d="M26 8H574L320 232Q300 247 280 232Z" fill="none" stroke="#A88750" strokeWidth="1.4" />
    </svg>
  );
}
