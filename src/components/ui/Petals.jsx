import { useRef } from 'react';
import { useInView } from 'framer-motion';

// x %, size px, fall s, delay s, drift px, colour
const PETALS = [
  [6, 13, 17, -2, 60, '#D9A5A0'],
  [18, 10, 21, -11, -40, '#E3BDB4'],
  [31, 12, 19, -6, 50, '#C98F8B'],
  [46, 9, 23, -16, -50, '#E3BDB4'],
  [62, 13, 18, -9, 45, '#D9A5A0'],
  [77, 10, 22, -4, -55, '#C98F8B'],
  [90, 12, 20, -14, -35, '#E3BDB4'],
];

/** CSS-only drifting petals. They stop entirely when their section is off screen. */
export default function Petals() {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} className="petals" data-running={inView} aria-hidden="true">
      {PETALS.map(([x, size, dur, delay, drift, fill]) => (
        <svg
          key={x}
          viewBox="0 0 20 24"
          width={size}
          style={{ left: `${x}%`, animationDuration: `${dur}s`, animationDelay: `${delay}s`, '--drift': `${drift}px` }}
        >
          <path d="M10 0C17 5 20 12 16 19C14 23 8 25 5 21C0 15 3 6 10 0Z" fill={fill} />
          <path d="M10 2C11 9 10 15 8 21" stroke="#B87979" strokeOpacity=".35" fill="none" />
        </svg>
      ))}
    </div>
  );
}
