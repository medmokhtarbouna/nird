import { motion } from 'framer-motion';
import { useNirdStore, SceneType } from '@/store/useNirdStore';
import { Home, MapPin, Calculator, Users, Settings } from 'lucide-react';

const navItems: { id: SceneType | 'simulator' | 'community' | 'accessibility'; label: string; icon: React.ReactNode }[] = [
  { id: 'landing', label: 'Accueil', icon: <Home size={18} /> },
  { id: 'village', label: 'Village', icon: <MapPin size={18} /> },
  { id: 'simulator', label: 'Simulateur', icon: <Calculator size={18} /> },
  { id: 'community', label: 'Communauté', icon: <Users size={18} /> },
  { id: 'accessibility', label: 'Accessibilité', icon: <Settings size={18} /> },
];

export const NavigationHUD = () => {
  const { 
    currentScene, 
    setCurrentScene, 
    setShowOverlay, 
    setOverlayContent,
    nirdScore 
  } = useNirdStore();

  const handleNavClick = (id: string) => {
    if (id === 'simulator') {
      setCurrentScene('simulator');
    } else if (id === 'community') {
      setOverlayContent('community');
      setShowOverlay(true);
    } else if (id === 'accessibility') {
      setOverlayContent('accessibility');
      setShowOverlay(true);
    } else {
      setCurrentScene(id as SceneType);
    }
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 p-4"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-3 cursor-pointer"
          whileHover={{ scale: 1.02 }}
          onClick={() => setCurrentScene('landing')}
        >
          <img 
            src="/logo.png" 
            alt="NIRD Logo" 
            className="w-8 h-8 object-contain"
          />
          <span className="font-display text-xl text-gradient-nird font-bold">NIRD</span>
        </motion.div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-1 glass-panel rounded-full px-2 py-1">
          {navItems.map((item) => {
            const isActive = 
              (item.id === 'landing' || item.id === 'village' || item.id === 'simulator') && currentScene === item.id;
            
            return (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.icon}
                <span className="hidden lg:inline">{item.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* NIRD Score */}
        <motion.div
          className="glass-panel rounded-full px-4 py-2 flex items-center gap-2"
          whileHover={{ scale: 1.02 }}
        >
          <span className="text-xs text-muted-foreground hidden sm:inline">Score NIRD</span>
          <span className="font-display text-lg text-gradient-nird font-bold">{nirdScore}</span>
        </motion.div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-50">
        <div className="glass-panel rounded-full px-2 py-2 flex items-center justify-around">
          {navItems.slice(0, 4).map((item) => {
            const isActive = 
              (item.id === 'landing' || item.id === 'village' || item.id === 'simulator') && currentScene === item.id;
            
            return (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-full text-xs ${
                  isActive
                    ? 'text-primary'
                    : 'text-muted-foreground'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {item.icon}
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
};
