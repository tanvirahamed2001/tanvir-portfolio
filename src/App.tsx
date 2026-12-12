import { useCallback, useState } from 'react';
import { BootLoader } from './components/BootLoader';
import { Navbar } from './components/layout/Navbar';
import { GlobeHero } from './components/sections/GlobeHero';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Skills } from './components/sections/Skills';
import { CodingStats } from './components/sections/CodingStats';
import { AboutSection } from './components/sections/AboutSection';
import { ContactFooter } from './components/sections/ContactFooter';
import { StarfieldBackground } from './components/ui/StarfieldBackground';
import { useCursorDynamics } from './hooks/useCursorDynamics';

export function App() {
  const [fps, setFps] = useState(60);
  const [appReady, setAppReady] = useState(false);

  const { normalizedRef, reticleRef } = useCursorDynamics({
    sensitivity: 1.15,
    damping: 0.08,
  });

  const handleBootComplete = useCallback(() => {
    setAppReady(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <BootLoader onComplete={handleBootComplete} />
      <div ref={reticleRef} className="hud-reticle" aria-hidden="true" />
      <StarfieldBackground />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[250] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-accent-ink"
      >
        Skip to main content
      </a>

      <div className={appReady ? 'app-ready' : ''}>
        <Navbar fps={fps} />

        <main id="main-content" className="relative z-10">
          <GlobeHero onFpsUpdate={setFps} cursorParallaxRef={normalizedRef} />
          <Projects />
          <Experience />
          <Skills />
          <CodingStats />
          <AboutSection />
        </main>

        <ContactFooter />
      </div>
    </div>
  );
}

export default App;
