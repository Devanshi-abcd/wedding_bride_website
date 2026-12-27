import { wedding } from '../../data/weddingData.js';
import { Lotus } from '../ui/Ornaments.jsx';
import Reveal from '../ui/Reveal.jsx';
import canopy from '../../assets/art/canopy.webp';
import courtyard from '../../assets/art/courtyard.webp';
import ganesha from '../../assets/art/ganesha.webp';

export default function Families() {
  const [bride, groom] = wedding.families;
  return (
    <section id="families" className="families" aria-label="Our families">
      <Reveal y={-26} className="families-canopy"><img src={canopy} alt="" width="1054" height="560" loading="lazy" /></Reveal>
      <Reveal className="families-ganesha"><img src={ganesha} alt="Ganesha motif" width="260" height="343" loading="lazy" /></Reveal>
      <Reveal className="families-title"><h2 className="eyebrow">{wedding.familiesTitle}</h2></Reveal>
      <div className="families-grid">
        <Family {...bride} />
        <Reveal className="families-join" aria-hidden="true">
          <span className="rule-v" />
          <Lotus className="w-10 text-gold" />
          <span className="rule-v rule-v--flip" />
        </Reveal>
        <Family {...groom} delay={0.15} />
      </div>
      <Reveal y={30} className="families-courtyard">
        <img src={courtyard} alt="Painted illustration of a couple walking into a courtyard of lanterns and flowers" width="1054" height="752" loading="lazy" />
      </Reveal>
    </section>
  );
}

function Family({ parents, delay = 0 }) {
  return (
    <Reveal delay={delay} className="text-center">
      {parents.map((name) => (
        <p key={name} className="mt-4 text-balance font-serif text-[clamp(1.55rem,6.6vw,2.3rem)] leading-[1.15] text-olive">{name}</p>
      ))}
    </Reveal>
  );
}
