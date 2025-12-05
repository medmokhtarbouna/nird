import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import { AnimatePresence } from 'framer-motion';
import { LandingScene } from './scenes/LandingScene';
import { VillageScene } from './scenes/VillageScene';
import { NavigationHUD } from './ui/NavigationHUD';
import { LandingOverlay } from './ui/LandingOverlay';
import { LoadingScreen } from './ui/LoadingScreen';
import { InfoOverlay } from './overlays/InfoOverlay';
import { SimulatorOverlay } from './overlays/SimulatorOverlay';
import { CommunityOverlay } from './overlays/CommunityOverlay';
import { AccessibilityOverlay } from './overlays/AccessibilityOverlay';
import { IntroOverlay } from './village/IntroOverlay';
import { DecisionPanel } from './village/DecisionPanel';
import { LandingSections } from './landing/LandingSections';
import { SimulatorPage } from './simulator/SimulatorPage';
import { useNirdStore } from '@/store/useNirdStore';

export const NirdExperience = () => {
  const { currentScene, isLoading, setIsLoading, highContrast } = useNirdStore();

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [setIsLoading]);

  // Enable/disable scrolling based on scene
  useEffect(() => {
    if ((currentScene === 'landing' || currentScene === 'simulator') && !isLoading) {
      document.body.classList.add('landing-scroll');
    } else {
      document.body.classList.remove('landing-scroll');
    }
    
    return () => {
      document.body.classList.remove('landing-scroll');
    };
  }, [currentScene, isLoading]);

  return (
    <div className={`w-full min-h-screen ${highContrast ? 'contrast-125' : ''}`}>
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      {/* Navigation HUD - always visible */}
      {!isLoading && <NavigationHUD />}

      {/* Hero Section with 3D Canvas - hide for simulator */}
      {currentScene !== 'simulator' && (
        <div className="relative w-full h-screen overflow-hidden">
          <Canvas
            className="w-full h-full"
            gl={{ 
              antialias: true, 
              alpha: false,
              powerPreference: 'high-performance',
            }}
            dpr={[1, 2]}
            shadows
          >
            <Suspense fallback={null}>
              {currentScene === 'landing' && <LandingScene />}
              {currentScene === 'village' && <VillageScene />}
              <Preload all />
            </Suspense>
          </Canvas>

          {/* UI Overlays */}
          {!isLoading && (
            <>
              <LandingOverlay />
              <InfoOverlay />
              <SimulatorOverlay />
              <CommunityOverlay />
              <AccessibilityOverlay />
              {/* Village simulation overlays */}
              {currentScene === 'village' && (
                <>
                  <IntroOverlay />
                  <DecisionPanel />
                </>
              )}
            </>
          )}
        </div>
      )}

      {/* Landing Sections - only show on landing page */}
      {!isLoading && currentScene === 'landing' && <LandingSections />}

      {/* Simulator Page - full page */}
      {!isLoading && currentScene === 'simulator' && <SimulatorPage />}

      {/* Skip to content for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:glass-panel focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Aller au contenu principal
      </a>

      {/* Hidden main content for screen readers */}
      <main id="main-content" className="sr-only">
        <h1>NIRD - Numérique Inclusif, Responsable, Durable</h1>
        <p>
          Bienvenue dans le village numérique résistant. Explorez les différents 
          thèmes du numérique responsable : Inclusion, Responsabilité, Durabilité,
          Libération des Big Tech, et Réemploi.
        </p>
      </main>
    </div>
  );
};
