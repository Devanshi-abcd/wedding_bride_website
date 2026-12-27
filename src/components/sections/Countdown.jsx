import { useEffect, useState } from 'react';
import { wedding } from '../../data/weddingData.js';
import { Divider } from '../ui/Ornaments.jsx';
import Reveal from '../ui/Reveal.jsx';

const target = new Date(wedding.countdown.target).getTime();
const secondsLeft = () => Math.max(0, Math.floor((target - Date.now()) / 1000));

/** Live countdown to the ceremony. Disappears once the moment has arrived. */
export default function Countdown() {
  const [left, setLeft] = useState(secondsLeft);

  useEffect(() => {
    const t = setInterval(() => setLeft(secondsLeft()), 1000);
    return () => clearInterval(t);
  }, []);

  if (left <= 0) return null;

  const units = [
    ['Days', Math.floor(left / 86400)],
    ['Hours', Math.floor(left / 3600) % 24],
    ['Minutes', Math.floor(left / 60) % 60],
    ['Seconds', left % 60],
  ];

  return (
    <section className="countdown" aria-labelledby="countdown-title">
      <Reveal>
        <Divider />
        <h2 id="countdown-title" className="eyebrow mt-5">{wedding.countdown.title}</h2>
        <div className="countdown-units" role="timer" aria-live="off">
          {units.map(([label, value]) => (
            <div key={label} className="countdown-unit">
              <span className="countdown-value">{String(value).padStart(2, '0')}</span>
              <span className="countdown-label">{label}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
