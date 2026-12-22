import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { wedding } from '../../data/weddingData.js';
import { SectionHeading } from '../ui/Ornaments.jsx';
import Reveal from '../ui/Reveal.jsx';
import Lightbox from '../ui/Lightbox.jsx';
import bougainvillea from '../../assets/art/bougainvillea.webp';

export default function Gallery() {
  const [active, setActive] = useState(null);
  const { title, items } = wedding.gallery;
  return (
    <section id="gallery" className="relative overflow-hidden py-24 md:py-32" aria-labelledby="gallery-title">
      <img src={bougainvillea} alt="" loading="lazy" width="434" height="412" className="gallery-bloom" />
      <SectionHeading id="gallery-title">{title}</SectionHeading>
      <div className="gallery">
        {items.map((item, i) => (
          <Reveal key={item.src} className="gallery-item" delay={(i % 3) * 0.08} viewport={{ once: true, amount: 0.12 }}>
            <button type="button" className="plate" onClick={() => setActive(i)} aria-label={`View larger: ${item.alt}`}>
              <span className="plate-window">
                <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>
        {active !== null && <Lightbox items={items} start={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}
