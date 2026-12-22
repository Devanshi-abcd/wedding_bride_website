import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { wedding } from '../../data/weddingData.js';
import Petals from '../ui/Petals.jsx';
import { ease } from '../ui/Reveal.jsx';
import heroWide from '../../assets/art/hero-wide.webp';
import heroMobile from '../../assets/art/hero-mobile.webp';

const line = {
  hidden: { opacity: 0, y: 18 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 1.1, delay: 0.5 + i * 0.22, ease } }),
};

export default function Hero({ play }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const artY = useTransform(scrollYProgress, [0, 1], ['0%', '9%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const state = { initial: 'hidden', animate: play ? 'show' : 'hidden', variants: line };
  const { groom, bride } = wedding.couple;

  return (
    <section id="top" ref={ref} className="hero">
      <motion.div className="hero-text" style={reduced ? undefined : { y: textY }}>
        <motion.p {...state} custom={0} className="eyebrow">{wedding.hero.above}</motion.p>
        <h1 className="hero-names" aria-label={`${bride.first} and ${groom.first}`}>
          {[bride.first, '&', groom.first].map((word, i) => (
            <motion.span
              key={word}
              aria-hidden="true"
              className={i === 1 ? 'hero-amp' : 'hero-name'}
              initial={{ opacity: 0, clipPath: 'inset(-40% 100% -40% -20%)' }}
              animate={play ? { opacity: 1, clipPath: 'inset(-40% -20% -40% -20%)' } : undefined}
              transition={{ duration: i === 1 ? 0.8 : 1.6, delay: 0.8 + i * 0.45, ease }}
            >
              {word}
            </motion.span>
          ))}
        </h1>
        <motion.p {...state} custom={6} className="font-serif text-[clamp(1.15rem,4.8vw,1.6rem)] italic text-brown">
          {wedding.hero.below}
        </motion.p>
        <motion.p {...state} custom={7} className="mt-3 font-caps text-[clamp(0.95rem,4vw,1.3rem)] tracking-[0.12em] text-olive">
          {wedding.dates}
        </motion.p>
      </motion.div>

      <motion.div className="hero-art" style={reduced ? undefined : { y: artY }}>
        <motion.picture
          className="block"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={play ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 2.4, delay: 0.15, ease }}
          style={{ transformOrigin: '50% 100%' }}
        >
          <source media="(min-width: 1024px)" srcSet={heroWide} width="2294" height="988" />
          <img
            src={heroMobile}
            width="1240"
            height="988"
            alt="Painted illustration of a bride and groom, seen from behind, beneath a rose-covered palace arch beside a lake"
            fetchPriority="high"
          />
        </motion.picture>
      </motion.div>
      <Petals />
    </section>
  );
}
