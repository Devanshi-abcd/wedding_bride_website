import { ArrowUpRight } from 'lucide-react';
import { wedding } from '../../data/weddingData.js';
import { TallArchFrame } from '../ui/Ornaments.jsx';
import Reveal from '../ui/Reveal.jsx';
import pavilion from '../../assets/art/pavilion-mobile.webp';
import bells from '../../assets/art/bells.webp';

export default function Venue() {
  const { venue, homeAddress } = wedding;
  return (
    <section id="venue" className="venue" aria-labelledby="venue-title">
      <img src={bells} alt="" width="219" height="372" loading="lazy" className="venue-bells" />
      <img src={bells} alt="" width="219" height="372" loading="lazy" className="venue-bells venue-bells--left" />
      <Reveal className="venue-arch" viewport={{ once: true, amount: 0.1 }}>
        <TallArchFrame />
        <div className="venue-text">
          <MapPinArt />
          <p className="eyebrow mt-4">The Venue</p>
          <h2 id="venue-title" className="mt-4 text-balance font-serif text-[clamp(2.1rem,9vw,3.6rem)] leading-[1.02] text-olive">{venue.name}</h2>
          <address className="mt-5 text-[0.95rem] not-italic leading-7 text-brown md:text-base">
            {venue.lines.map((l) => <span key={l} className="block">{l}</span>)}
          </address>
          <a href={venue.mapsUrl} target="_blank" rel="noopener noreferrer" className="directions">
            Get Directions <ArrowUpRight size={17} strokeWidth={1.4} aria-hidden="true" />
          </a>
        </div>
        <img src={pavilion} alt="Painted illustration of a palace pavilion overlooking a lake" width="1120" height="988" loading="lazy" className="venue-art" />
      </Reveal>
      <Reveal className="mx-auto mt-16 max-w-md px-8 text-center">
        <h3 className="eyebrow">{homeAddress.title}</h3>
        <address className="mt-4 text-balance font-serif text-xl not-italic leading-snug text-olive md:text-2xl">{homeAddress.text}</address>
      </Reveal>
    </section>
  );
}

function MapPinArt() {
  return (
    <svg viewBox="0 0 60 78" className="mx-auto w-11" fill="none" stroke="#A88750" strokeWidth="1.5" aria-hidden="true">
      <path d="M30 70C14 49 5 39 5 26A25 25 0 0 1 55 26C55 39 46 49 30 70Z" fill="#D9A5A0" fillOpacity=".38" />
      <path d="M30 63C17 46 10 37 10 26A20 20 0 0 1 50 26C50 37 43 46 30 63Z" strokeWidth=".8" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <path key={a} d="M30 24C26 19 27 14 30 12C33 14 34 19 30 24Z" transform={`rotate(${a} 30 26)`} fill="#F5EBDD" strokeWidth="1" />
      ))}
      <circle cx="30" cy="26" r="2.600" fill="#A88750" />
      <path d="M18 72C24 76 36 76 42 72" strokeLinecap="round" />
    </svg>
  );
}
