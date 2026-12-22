import { wedding } from '../../data/weddingData.js';
import { Lotus } from '../ui/Ornaments.jsx';
import heroMobile from '../../assets/art/hero-mobile.webp';

/** The illustrated card that slides out of the envelope. */
export default function CardFace() {
  return (
    <div className="card-face">
      <span className="card-face-rule" />
      <Lotus className="mt-[5cqw] w-[9cqw] text-gold" />
      <p className="font-script text-[10cqw] leading-tight text-olive">
        {wedding.couple.bride.first} <span className="text-gold">&amp;</span> {wedding.couple.groom.first}
      </p>
      <img src={heroMobile} alt="" className="mt-auto w-full" />
    </div>
  );
}
