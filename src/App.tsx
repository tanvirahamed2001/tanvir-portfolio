import { useCallback, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { GlobeHero } from './components/sections/GlobeHero';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Skills } from './components/sections/Skills';
import { CodingStats } from './components/sections/CodingStats';
import { About } from './components/sections/About';
import { ContactFooter } from './components/sections/ContactFooter';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { StarfieldBackground } from './components/ui/StarfieldBackground';

export function App() {
  const [fps, setFps] = useState(60);
  const [globeReady, setGlobeReady] = useState(false);

  const handleReady = useCallback(() => {
    setGlobeReady(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-canvas text-ink">
      <LoadingScreen ready={globeReady} />
      <StarfieldBackground />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[250] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-accent-ink"
      >
        Skip to main content
      </a>

      <Navbar fps={fps} />

      <main id="main-content" className="relative z-10">
        <GlobeHero onFpsUpdate={setFps} onReady={handleReady} />
        <Projects />
        <Experience />
        <Skills />
        <CodingStats />
        <About />
      </main>

      <ContactFooter />
    </div>
  );
}

export default App;
