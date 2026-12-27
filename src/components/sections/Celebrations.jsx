import { wedding } from '../../data/weddingData.js';
import { ArchOutline, Lotus, SectionHeading } from '../ui/Ornaments.jsx';
import Reveal from '../ui/Reveal.jsx';
import mandap from '../../assets/art/event-mandap.webp';
import haldi from '../../assets/art/event-haldi.webp';
import sangeet from '../../assets/art/event-sangeet.webp';
import jaanaagman from '../../assets/art/event-jaanaagman.webp';
import hastmelaap from '../../assets/art/event-hastmelaap.webp';
import vidaai from '../../assets/art/event-vidaai.webp';

const art = { mandap, haldi, sangeet, jaanaagman, hastmelaap, vidaai };

export default function Celebrations() {
  return (
    <section id="celebrations" className="px-5 py-24 md:py-32" aria-labelledby="celebrations-title">
      <SectionHeading id="celebrations-title">The Celebrations</SectionHeading>
      {wedding.days.map((day) => (
        <div key={day.label} className="mx-auto mt-16 max-w-6xl md:mt-24">
          <Reveal className="text-center">
            <h3>
              <span className="block font-script text-[2.6rem] leading-none text-rose-deep md:text-5xl">{day.label}</span>
              <span className="mt-3 block font-caps text-lg tracking-[0.12em] text-olive md:text-xl">{day.date}</span>
            </h3>
          </Reveal>
          <ol className="timeline" data-count={day.events.length}>
            {day.events.map((event, i) => (
              <Reveal as="li" key={event.id} delay={0.06 * i} className="event" data-event={event.id}>
                <div className="event-arch">
                  <div className="event-art"><img src={art[event.id]} alt="" width="720" height="900" loading="lazy" /></div>
                  <ArchOutline className="event-outline" />
                </div>
                <div className="event-text">
                  <Lotus className="event-node" />
                  <h4 className="text-balance font-serif text-[clamp(1.6rem,7vw,2.2rem)] leading-[1.08] text-olive">{event.name}</h4>
                  <p className="event-time">{event.time}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
}
