import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { useSimulationStore } from '@/store/useSimulationStore';

export const IndicatorsBar = () => {
  const { phase, indicators, scoreNIRD } = useSimulationStore();
  
  const isVisible = phase === 'introShield' || phase === 'simulation';
  
  if (!isVisible) return null;
  
  const indicatorData = [
    {
      label: 'Inclusion',
      value: indicators.inclusion,
      color: '#0ea5e9',
      icon: '🌐',
    },
    {
      label: 'Responsabilité',
      value: indicators.responsabilite,
      color: '#895af6',
      icon: '⚖️',
    },
    {
      label: 'Durabilité',
      value: indicators.durabilite,
      color: '#22c55e',
      icon: '🌱',
    },
    {
      label: 'Dépendance Big Tech',
      value: indicators.dependanceBigTech,
      color: '#ef4444',
      icon: '⚠️',
      inverse: true, // Lower is better
    },
  ];
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
        className="fixed top-4 left-4 w-80 z-30"
      >
        <Card className="glass-panel border-2 border-primary/20 shadow-xl">
          <CardContent className="p-4 space-y-4">
            {/* Score NIRD */}
            <div className="text-center pb-2 border-b border-border">
              <div className="text-sm text-white mb-1">Score NIRD</div>
              <motion.div
                key={scoreNIRD}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                className="text-3xl font-bold bg-gradient-to-r from-primary via-purple-500 to-green-500 bg-clip-text text-transparent"
              >
                {Math.round(scoreNIRD)}
              </motion.div>
            </div>
            
            {/* Indicators */}
            <div className="space-y-3">
              {indicatorData.map((indicator) => (
                <div key={indicator.label} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5">
                      <span>{indicator.icon}</span>
                      <span className="font-medium">{indicator.label}</span>
                    </span>
                    <motion.span
                      key={indicator.value}
                      initial={{ scale: 1.1, color: indicator.color }}
                      animate={{ scale: 1, color: 'inherit' }}
                      className="font-bold"
                      style={{ color: indicator.color }}
                    >
                      {Math.round(indicator.value)}%
                    </motion.span>
                  </div>
                  <div className="relative h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: indicator.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${indicator.value}%` }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            {phase === 'simulation' && (
              <div className="pt-2 border-t border-border text-xs text-center text-white">
                Prenez des décisions pour améliorer ces indicateurs
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  );
};

