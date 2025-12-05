import { motion, AnimatePresence } from 'framer-motion';
import { useNirdStore } from '@/store/useNirdStore';
import { NirdButton } from '../ui/NirdButton';
import { X, ExternalLink, CheckCircle } from 'lucide-react';

const buildingInfo: Record<string, {
  title: string;
  icon: string;
  description: string;
  points: string[];
  resources: { label: string; url: string }[];
}> = {
  inclusion: {
    title: 'Inclusion Numérique',
    icon: '🌐',
    description: 'Rendre le numérique accessible à tous, indépendamment de l\'âge, du handicap, ou du niveau socio-économique.',
    points: [
      'Formation aux outils numériques pour tous les publics',
      'Accessibilité RGAA/WCAG pour les sites web',
      'Équipements adaptés aux personnes en situation de handicap',
      'Accompagnement personnalisé pour les seniors',
    ],
    resources: [
      { label: 'Référentiel RGAA', url: 'https://accessibilite.numerique.gouv.fr/' },
      { label: 'France Numérique', url: 'https://www.numerique.gouv.fr/' },
    ],
  },
  responsibility: {
    title: 'Responsabilité Numérique',
    icon: '⚖️',
    description: 'Adopter une utilisation éthique et consciente des technologies numériques.',
    points: [
      'Protection des données personnelles',
      'Lutte contre la désinformation',
      'Éthique de l\'intelligence artificielle',
      'Transparence algorithmique',
    ],
    resources: [
      { label: 'CNIL', url: 'https://www.cnil.fr/' },
      { label: 'Défenseur des droits', url: 'https://www.defenseurdesdroits.fr/' },
    ],
  },
  durability: {
    title: 'Durabilité Numérique',
    icon: '🌱',
    description: 'Minimiser l\'impact environnemental de nos usages numériques.',
    points: [
      'Réduction de la consommation énergétique',
      'Allongement de la durée de vie des équipements',
      'Eco-conception des services numériques',
      'Recyclage responsable des déchets électroniques',
    ],
    resources: [
      { label: 'ADEME', url: 'https://www.ademe.fr/' },
      { label: 'GreenIT', url: 'https://www.greenit.fr/' },
    ],
  },
  liberation: {
    title: 'Libération des Big Tech',
    icon: '🔓',
    description: 'Retrouver notre souveraineté numérique face aux géants du web.',
    points: [
      'Alternatives aux GAFAM',
      'Logiciels libres et open source',
      'Hébergement de données en Europe',
      'Services décentralisés',
    ],
    resources: [
      { label: 'Framasoft', url: 'https://framasoft.org/' },
      { label: 'CHATONS', url: 'https://chatons.org/' },
    ],
  },
  reuse: {
    title: 'Réemploi & Sobriété',
    icon: '♻️',
    description: 'Prolonger la vie des équipements et adopter une approche minimaliste.',
    points: [
      'Installation de Linux sur machines anciennes',
      'Réparation plutôt que remplacement',
      'Achat de matériel reconditionné',
      'Sobriété dans les usages',
    ],
    resources: [
      { label: 'Ubuntu', url: 'https://ubuntu.com/' },
      { label: 'Emmabuntüs', url: 'https://emmabuntus.org/' },
    ],
  },
};

export const InfoOverlay = () => {
  const { 
    showOverlay, 
    overlayContent, 
    selectedBuilding, 
    setShowOverlay,
    setSelectedBuilding 
  } = useNirdStore();

  const handleClose = () => {
    setShowOverlay(false);
    setSelectedBuilding(null);
  };

  const info = selectedBuilding ? buildingInfo[selectedBuilding] : null;

  if (!showOverlay || overlayContent !== 'info' || !info) return null;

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
          className="relative glass-panel rounded-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto"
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
              <span className="text-4xl">{info.icon}</span>
              <div>
                <h2 className="font-display text-xl font-bold text-gradient-nird">
                  {info.title}
                </h2>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            <p className="text-muted-foreground">{info.description}</p>

            {/* Points */}
            <div className="space-y-3">
              <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider">
                Points clés
              </h3>
              <ul className="space-y-2">
                {info.points.map((point, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <CheckCircle size={18} className="text-nird-ocean mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="space-y-3">
              <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider">
                Ressources
              </h3>
              <div className="flex flex-wrap gap-2">
                {info.resources.map((resource) => (
                  <a
                    key={resource.url}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel px-3 py-2 rounded-lg text-sm flex items-center gap-2 hover:bg-muted/50 transition-colors"
                  >
                    {resource.label}
                    <ExternalLink size={14} className="text-muted-foreground" />
                  </a>
                ))}
              </div>
            </div>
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
