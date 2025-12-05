import { motion, AnimatePresence } from 'framer-motion';
import { useNirdStore } from '@/store/useNirdStore';
import { NirdButton } from '../ui/NirdButton';
import { X, Eye, Type, Sparkles, Check } from 'lucide-react';

export const AccessibilityOverlay = () => {
  const { 
    showOverlay, 
    overlayContent, 
    setShowOverlay,
    reducedMotion,
    setReducedMotion,
    highContrast,
    setHighContrast
  } = useNirdStore();

  const handleClose = () => {
    setShowOverlay(false);
  };

  if (!showOverlay || overlayContent !== 'accessibility') return null;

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
          className="relative glass-panel rounded-2xl max-w-md w-full"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        >
          {/* Header */}
          <div className="p-6 border-b border-border/50">
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-4">
              <span className="text-4xl">♿</span>
              <div>
                <h2 className="font-display text-xl font-bold text-gradient-nird">
                  Accessibilité
                </h2>
                <p className="text-sm text-muted-foreground">
                  Personnalisez votre expérience
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Reduced Motion */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sparkles size={20} className="text-primary" />
                <div>
                  <p className="font-medium">Réduire les animations</p>
                  <p className="text-xs text-muted-foreground">
                    Désactive les effets de mouvement
                  </p>
                </div>
              </div>
              <button
                onClick={() => setReducedMotion(!reducedMotion)}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  reducedMotion ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <motion.div
                  className="absolute top-1 w-4 h-4 bg-foreground rounded-full"
                  animate={{ left: reducedMotion ? 28 : 4 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </button>
            </div>

            {/* High Contrast */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Eye size={20} className="text-primary" />
                <div>
                  <p className="font-medium">Contraste élevé</p>
                  <p className="text-xs text-muted-foreground">
                    Améliore la lisibilité
                  </p>
                </div>
              </div>
              <button
                onClick={() => setHighContrast(!highContrast)}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  highContrast ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <motion.div
                  className="absolute top-1 w-4 h-4 bg-foreground rounded-full"
                  animate={{ left: highContrast ? 28 : 4 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </button>
            </div>

            {/* Conformity */}
            <div className="card-nird p-4 space-y-3">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider">
                Conformité
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-nird-ocean" />
                  <span>RGAA 4.1 (Référentiel Général d'Accessibilité)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-nird-ocean" />
                  <span>WCAG 2.1 niveau AA</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-nird-ocean" />
                  <span>Navigation au clavier</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-nird-ocean" />
                  <span>Compatible lecteurs d'écran</span>
                </div>
              </div>
            </div>

            {/* Info */}
            <p className="text-xs text-muted-foreground text-center">
              L'accessibilité est au cœur de NIRD. Contactez-nous si vous rencontrez des difficultés.
            </p>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-border/50">
            <NirdButton variant="outline" onClick={handleClose} className="w-full">
              Fermer
            </NirdButton>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
