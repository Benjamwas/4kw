import React, { useEffect, useState } from 'react';
import { SiteHeader } from '../components/SiteHeader';
import { Hero } from '../components/Hero';
import { MusicSection } from '../components/MusicSection';
import { MerchSection } from '../components/MerchSection';
import { Footer } from '../components/Footer';
import { FloatingPlayer } from '../components/FloatingPlayer';
import { CinematicEntry } from '../components/CinematicEntry';
export function Home() {
  const [hasEntered, setHasEntered] = useState(false);
  useEffect(() => {
    const entered = sessionStorage.getItem('fw_entered');
    if (entered) {
      setHasEntered(true);
    }
  }, []);
  const handleEnter = () => {
    sessionStorage.setItem('fw_entered', 'true');
    setHasEntered(true);
  };
  return (
    <div className="min-h-screen bg-fw-black text-fw-white font-sans selection:bg-fw-red selection:text-fw-white">
      {!hasEntered && <CinematicEntry onEnter={handleEnter} />}

      <div className={!hasEntered ? 'h-screen overflow-hidden' : ''}>
        <SiteHeader />
        <main>
          <Hero />
          <MusicSection isPreview={true} />
          <MerchSection isPreview={true} />
        </main>
        <Footer />
        <FloatingPlayer />
      </div>
    </div>);

}