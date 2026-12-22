import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Envelope from './Envelope.jsx';
import ScratchCard from './ScratchCard.jsx';
import foil from '../../assets/art/foil.webp';
import bougainvillea from '../../assets/art/bougainvillea.webp';

export default function Opening({ onEnter }) {
  const [scene, setScene] = useState('envelope');

  useEffect(() => {
    new Image().src = foil; // so the gold is there the moment the card arrives
  }, []);

  return (
    <motion.div
      className="paper fixed inset-0 z-50 overflow-hidden"
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 1.3, ease: [0.4, 0, 0.2, 1] }}
    >
      <img src={bougainvillea} alt="" className="opening-bloom opening-bloom--tr" />
      <img src={bougainvillea} alt="" className="opening-bloom opening-bloom--bl" />
      <AnimatePresence>
        {scene === 'envelope' ? (
          <Envelope key="envelope" onOpened={() => setScene('scratch')} />
        ) : (
          <ScratchCard key="scratch" onDone={onEnter} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
