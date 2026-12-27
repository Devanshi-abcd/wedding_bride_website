import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Opening from './components/opening/Opening.jsx';
import Nav from './components/ui/Nav.jsx';
import { ArchClip } from './components/ui/Ornaments.jsx';
import Hero from './components/sections/Hero.jsx';
import Countdown from './components/sections/Countdown.jsx';
import Families from './components/sections/Families.jsx';
import Celebrations from './components/sections/Celebrations.jsx';
import Gallery from './components/sections/Gallery.jsx';
import Venue from './components/sections/Venue.jsx';
import Closing from './components/sections/Closing.jsx';
import { useScrollLock } from './hooks/useScrollLock.js';

export default function App() {
  const [entered, setEntered] = useState(false);
  useScrollLock(!entered);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ArchClip />
      <AnimatePresence>
        {!entered && <Opening key="opening" onEnter={() => setEntered(true)} />}
      </AnimatePresence>
      {/* The invitation waits underneath so the hero is ready when the card lifts away. */}
      <div inert={entered ? undefined : ''}>
        <Nav visible={entered} />
        <main>
          <Hero play={entered} />
          <Countdown />
          <Families />
          <Celebrations />
          <Gallery />
          <Venue />
          <Closing />
        </main>
      </div>
    </MotionConfig>
  );
}
