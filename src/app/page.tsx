'use client';

import { useState, useEffect } from 'react';
import { Hero } from './components/organisms/Hero';
import { SubHero } from './components/organisms/SubHero';
import { Gallery } from './components/organisms/Gallery';
import { TemporaryExhibitions } from './components/organisms/TemporaryExhibitions';
import { About } from './components/organisms/About';

export default function Page() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const handleScroll = () => {
      setScrollY(Math.max(0, window.scrollY));
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <section
        className="relative text-gray-100 bg-center bg-no-repeat flex"
        style={{
          backgroundImage: 'url(/img/bg/hero.jpg)',
          backgroundSize: 'cover', // Mantém cover para desktop e mobile
          backgroundPosition: `center calc(50% + ${scrollY * 0.4}px)`,
        }}
      >


        <div className="flex flex-wrap items-end p-4 md:p-8">
          <Hero onButtonClick={() => { throw new Error('Function not implemented.'); }} imageUrl={''} />
          <SubHero />
        </div>
      </section>
      
      <Gallery
        title="Gallery"
        description="A new selection of paintings from the Met collection on every visit." 
        id="gallery"
      />

      <TemporaryExhibitions
        title="Temporary Exhibitions"
        description="Two themed selections from the Met collection."
        id="temporary-exhibitions"
      />

      <About 
        title="About this project"
        id="about"
      />
    </>
  );
}
