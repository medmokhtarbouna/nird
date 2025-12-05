import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useNirdStore } from '@/store/useNirdStore';
import { NirdButton } from '../ui/NirdButton';
import { X, Monitor, Leaf, Coins, Clock, ArrowRight } from 'lucide-react';

export const SimulatorOverlay = () => {
  const { 
    showOverlay, 
    overlayContent, 
    setShowOverlay,
    simulatorData,
    setSimulatorData,
    nirdScore,
    setNirdScore
  } = useNirdStore();

  const [isSimulating, setIsSimulating] = useState(false);

  const handleClose = () => {
    setShowOverlay(false);
  };

  const handleOSChange = (os: 'windows' | 'linux') => {
    setSimulatorData({ currentOS: os });
  };

  const handleAgeChange = (age: number) => {
    setSimulatorData({ machineAge: age });
  };

  const simulateMigration = () => {
    setIsSimulating(true);
    
    // Simulate calculation
    setTimeout(() => {
      const baseScore = simulatorData.currentOS === 'linux' ? 30 : 0;
      const ageBonus = Math.min(simulatorData.machineAge * 5, 25);
      const co2 = simulatorData.currentOS === 'linux' ? 45 + simulatorData.machineAge * 8 : 0;
      const cost = simulatorData.currentOS === 'linux' ? 150 + simulatorData.machineAge * 50 : 0;
      
      setSimulatorData({
        co2Saved: co2,
        costSaved: cost,
      });
      
      setNirdScore(Math.min(45 + baseScore + ageBonus, 100));
      setIsSimulating(false);
    }, 1500);
  };

  if (!showOverlay || overlayContent !== 'simulator') return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          onClick={handleClose}
        />

        {/* Panel */}
        <motion.div
          className="relative glass-panel rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          {/* Header */}
          <div className="sticky top-0 glass-panel rounded-t-2xl p-6 border-b border-border/50">
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-4">
              <span className="text-4xl">🖥️</span>
              <div>
                <h2 className="font-display text-xl font-bold text-gradient-nird">
                  Simulateur NIRD
                </h2>
                <p className="text-sm text-muted-foreground">
                  Estimez l'impact de votre transition numérique
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-8">
            {/* OS Selection */}
            <div className="space-y-4">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                <Monitor size={18} className="text-primary" />
                Système d'exploitation actuel
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleOSChange('windows')}
                  className={`card-nird p-4 text-center transition-all ${
                    simulatorData.currentOS === 'windows'
                      ? 'border-nird-pink ring-2 ring-nird-pink/30'
                      : ''
                  }`}
                >
                  <span className="text-3xl mb-2 block">🪟</span>
                  <span className="font-medium">Windows</span>
                </button>
                <button
                  onClick={() => handleOSChange('linux')}
                  className={`card-nird p-4 text-center transition-all ${
                    simulatorData.currentOS === 'linux'
                      ? 'border-nird-ocean ring-2 ring-nird-ocean/30'
                      : ''
                  }`}
                >
                  <span className="text-3xl mb-2 block">🐧</span>
                  <span className="font-medium">Linux</span>
                </button>
              </div>
            </div>

            {/* Machine Age */}
            <div className="space-y-4">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                <Clock size={18} className="text-primary" />
                Âge de votre machine (années)
              </h3>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={simulatorData.machineAge}
                  onChange={(e) => handleAgeChange(parseInt(e.target.value))}
                  className="flex-1 accent-primary"
                />
                <span className="font-display text-2xl text-gradient-nird w-12 text-center">
                  {simulatorData.machineAge}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Plus votre machine est ancienne, plus Linux peut prolonger sa vie utile
              </p>
            </div>

            {/* Simulate Button */}
            <NirdButton
              onClick={simulateMigration}
              disabled={isSimulating}
              className="w-full"
            >
              {isSimulating ? (
                <span className="flex items-center gap-2">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    ⚡
                  </motion.span>
                  Calcul en cours...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Calculer l'impact
                  <ArrowRight size={18} />
                </span>
              )}
            </NirdButton>

            {/* Results */}
            {(simulatorData.co2Saved > 0 || simulatorData.costSaved > 0) && (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="card-nird text-center">
                  <Leaf className="mx-auto mb-2 text-nird-ocean" size={28} />
                  <p className="font-display text-2xl font-bold text-gradient-nird">
                    {simulatorData.co2Saved} kg
                  </p>
                  <p className="text-xs text-muted-foreground">CO₂ économisé/an</p>
                </div>
                <div className="card-nird text-center">
                  <Coins className="mx-auto mb-2 text-nird-amber" size={28} />
                  <p className="font-display text-2xl font-bold text-gradient-nird">
                    {simulatorData.costSaved} €
                  </p>
                  <p className="text-xs text-muted-foreground">Économies estimées</p>
                </div>
                <div className="card-nird text-center">
                  <span className="text-2xl mb-2 block">🏆</span>
                  <p className="font-display text-2xl font-bold text-gradient-nird">
                    {nirdScore}/100
                  </p>
                  <p className="text-xs text-muted-foreground">Score NIRD</p>
                </div>
              </motion.div>
            )}

            {/* Info */}
            <div className="glass-panel rounded-lg p-4 text-sm text-muted-foreground">
              <p>
                💡 <strong>Astuce :</strong> En migrant vers Linux, vous pouvez prolonger 
                la durée de vie de votre ordinateur de 3 à 5 ans, réduisant ainsi votre 
                empreinte carbone et vos coûts.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
