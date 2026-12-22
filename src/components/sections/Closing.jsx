import { wedding } from '../../data/weddingData.js';
import Petals from '../ui/Petals.jsx';
import Reveal from '../ui/Reveal.jsx';
import closing from '../../assets/art/closing.webp';

export default function Closing() {
  const { closing: copy, couple, dates } = wedding;
  return (
    <section className="closing" aria-label="Closing">
      <img src={closing} width="1024" height="1536" loading="lazy" className="closing-art" alt="Painted illustration of a couple beneath a palace arch, watching the sun set over a lake palace" />
      <Petals />
      <div className="closing-text">
        <Reveal as="p" className="mx-auto max-w-[27ch] lg:max-w-[44ch] text-balance font-serif text-[clamp(1.15rem,4.9vw,1.7rem)] leading-snug text-brown">{copy.blessing}</Reveal>
        <Reveal as="p" delay={0.15} className="closing-names">
          {couple.bride.first} <span className="text-gold">&amp;</span> {couple.groom.first}
        </Reveal>
        <Reveal as="p" delay={0.25} className="font-caps text-[clamp(0.85rem,3.7vw,1.2rem)] tracking-[0.1em] text-olive">{dates}</Reveal>
        <Reveal as="p" delay={0.35} className="mx-auto mt-4 max-w-[26ch] lg:max-w-none text-balance font-serif text-[clamp(1.1rem,4.500vw,1.5rem)] italic leading-snug text-brown">{copy.thanks}</Reveal>
      </div>
    </section>
  );
}
