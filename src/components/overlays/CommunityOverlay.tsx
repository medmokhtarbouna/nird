import { motion, AnimatePresence } from 'framer-motion';
import { useNirdStore } from '@/store/useNirdStore';
import { NirdButton } from '../ui/NirdButton';
import { X, Users, BookOpen, Heart, MessageCircle, Github, ExternalLink } from 'lucide-react';

const resources = [
  {
    category: 'Formations',
    icon: <BookOpen size={20} />,
    items: [
      { name: 'Linux pour débutants', desc: 'Guide complet pour migrer vers Linux' },
      { name: 'Sobriété numérique', desc: 'Réduire son empreinte digitale' },
      { name: 'Accessibilité web', desc: 'Créer des sites inclusifs' },
    ],
  },
  {
    category: 'Communauté',
    icon: <Users size={20} />,
    items: [
      { name: 'Forum d\'entraide', desc: 'Posez vos questions techniques' },
      { name: 'Événements locaux', desc: 'Install parties et ateliers' },
      { name: 'Mentorat', desc: 'Accompagnement personnalisé' },
    ],
  },
  {
    category: 'Témoignages',
    icon: <Heart size={20} />,
    items: [
      { name: 'École de Rennes', desc: '150 postes migrés vers Linux' },
      { name: 'Mairie de Lyon', desc: 'Économie de 40 000€/an' },
      { name: 'Association AFUL', desc: '20 ans de logiciel libre' },
    ],
  },
];

export const CommunityOverlay = () => {
  const { showOverlay, overlayContent, setShowOverlay } = useNirdStore();

  const handleClose = () => {
    setShowOverlay(false);
  };

  if (!showOverlay || overlayContent !== 'community') return null;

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
          className="relative glass-panel rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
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
              <span className="text-4xl">🤝</span>
              <div>
                <h2 className="font-display text-xl font-bold text-gradient-nird">
                  Communauté & Ressources
                </h2>
                <p className="text-sm text-muted-foreground">
                  Rejoignez le mouvement pour un numérique responsable
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Resources Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {resources.map((section, sectionIndex) => (
                <motion.div
                  key={section.category}
                  className="space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: sectionIndex * 0.1 }}
                >
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wider flex items-center gap-2 text-primary">
                    {section.icon}
                    {section.category}
                  </h3>
                  <div className="space-y-3">
                    {section.items.map((item, itemIndex) => (
                      <motion.div
                        key={item.name}
                        className="card-nird p-4 cursor-pointer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <h4 className="font-medium text-foreground mb-1">{item.name}</h4>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Contribution CTA */}
            <div className="card-nird p-6 text-center">
              <h3 className="font-display text-lg font-bold mb-2">Contribuez au projet</h3>
              <p className="text-muted-foreground text-sm mb-4">
                NIRD est un projet open-source. Rejoignez-nous pour construire un numérique plus juste.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <NirdButton variant="primary" size="sm">
                  <span className="flex items-center gap-2">
                    <Github size={16} />
                    Contribuer sur GitHub
                  </span>
                </NirdButton>
                <NirdButton variant="outline" size="sm">
                  <span className="flex items-center gap-2">
                    <MessageCircle size={16} />
                    Rejoindre Discord
                  </span>
                </NirdButton>
              </div>
            </div>

            {/* Partners */}
            <div className="mt-8">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-center mb-4">
                Ils soutiennent NIRD
              </h3>
              <div className="flex flex-wrap justify-center gap-6">
                {['Framasoft', 'APRIL', 'La Quadrature', 'Mozilla'].map((partner) => (
                  <span
                    key={partner}
                    className="text-muted-foreground text-sm hover:text-foreground transition-colors cursor-pointer"
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-border/50 flex justify-between items-center">
            <p className="text-xs text-muted-foreground">
              Nuit de l'Info 2025 • Équipe NIRD
            </p>
            <NirdButton variant="ghost" size="sm" onClick={handleClose}>
              Fermer
            </NirdButton>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
