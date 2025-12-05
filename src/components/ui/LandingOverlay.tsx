import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useNirdStore } from '@/store/useNirdStore';
import { NirdButton } from './NirdButton';
import { ArrowRight, Leaf, Shield, Globe } from 'lucide-react';

export const LandingOverlay = () => {
  const { setCurrentScene, currentScene } = useNirdStore();
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    if (currentScene !== 'landing') return;

    const handleScroll = () => {
      const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      if (scrollPosition > 50) {
        setHasScrolled(true);
      } else {
        setHasScrolled(false);
      }
    };

    // Check initial scroll position
    handleScroll();

    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [currentScene]);

  if (currentScene !== 'landing') return null;

  return (
    <motion.div
      className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ 
        opacity: hasScrolled ? 0 : 1,
        y: hasScrolled ? -50 : 0
      }}
      transition={{ 
        opacity: { duration: 0.5 },
        y: { duration: 0.5 }
      }}
    >
      <div className="text-center px-4 pointer-events-auto">
        {/* Main title */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold mb-4">
            <div className='mt-28'></div>
            <span className="text-gradient-nird glow-text">NIRD</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="text-xl md:text-2xl text-muted-foreground mb-2 font-light"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          Numérique Inclusif, Responsable, Durable
        </motion.p>

        <motion.p
          className="text-sm text-muted-foreground mb-8 max-w-md mx-auto"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          Le village numérique résistant – Une alternative aux géants du numérique
        </motion.p>

        {/* Feature badges */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-10"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
        >
          {[
            { icon: <Globe size={16} />, label: 'Inclusif' },
            { icon: <Shield size={16} />, label: 'Responsable' },
            { icon: <Leaf size={16} />, label: 'Durable' },
          ].map((badge, index) => (
            <div
              key={badge.label}
              className="glass-panel rounded-full px-4 py-2 flex items-center gap-2 text-sm"
            >
              <span className="text-primary">{badge.icon}</span>
              <span className="text-foreground">{badge.label}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <NirdButton
            size="lg"
            onClick={() => setCurrentScene('village')}
            className="group"
          >
            <span className="flex items-center gap-2">
              Explorer le Village
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </span>
          </NirdButton>
        </motion.div>

        {/* Scroll indicator - hide when scrolled */}
        <AnimatePresence>
          {!hasScrolled && (
            <motion.div
              className="absolute bottom-24 left-1/2 -translate-x-1/2"
              initial={{ opacity: 1 }}
              animate={{ 
                y: [0, 10, 0],
                opacity: 1
              }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ 
                y: { duration: 2, repeat: Infinity },
                opacity: { duration: 0.3 },
                scale: { duration: 0.3 }
              }}
            >
              {/* <div className="text-muted-foreground text-xs flex flex-col items-center gap-2">
                <span>Faites défiler pour découvrir</span>
                <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
                  <motion.div
                    className="w-1 h-2 bg-muted-foreground rounded-full"
                    animate={{ y: [0, 12, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </div>
              </div> */}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
