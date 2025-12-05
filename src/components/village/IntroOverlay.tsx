import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useSimulationStore } from '@/store/useSimulationStore';
import { useNirdStore } from '@/store/useNirdStore';

const introTexts = {
  introVillage: {
    title: 'Une école au cœur d\'un monde numérique',
    text: (
      <>
        <p className="mb-4">
          « Ici, une communauté scolaire vit au rythme du numérique : cours en ligne, documents partagés, outils collaboratifs.
        </p>
        <p className="mb-4">
          Mais derrière cette apparente simplicité, l'école dépend presque entièrement de plateformes et de logiciels propriétaires.
        </p>
        <p>
          Un jour, cette dépendance pourrait coûter cher : en argent, en liberté, en impact écologique. »
        </p>
      </>
    ),
    buttonText: 'Suivant',
  },
  introAttack: {
    title: 'La pression des géants du numérique',
    text: (
      <>
        <p className="mb-4">
          « Suites bureautiques sous abonnement, licences à renouveler, services cloud hébergeant les données des élèves à l'autre bout du monde…
        </p>
        <p className="mb-4">
          Ces "technologies géantes" avancent, séduisantes et efficaces, mais elles tissent petit à petit une toile de dépendance autour de l'école.
        </p>
        <p>
          Chaque nouvel outil fermé limite un peu plus la capacité de la communauté à choisir son propre chemin. »
        </p>
      </>
    ),
    buttonText: 'Suivant',
  },
  introShield: {
    title: 'NIRD : construire la résilience numérique',
    text: (
      <>
        <p className="mb-4">
          « NIRD – Numérique Inclusif, Responsable et Durable – propose une autre voie :
        </p>
        <ul className="mb-4 list-disc list-inside space-y-2 ml-4">
          <li>prolonger la vie des équipements plutôt que les jeter,</li>
          <li>privilégier les logiciels libres et les solutions souveraines,</li>
          <li>et faire du numérique un levier d'inclusion pour tous les élèves.</li>
        </ul>
        <p>
          Ce bouclier n'est pas un mur contre la technologie, mais un filtre intelligent qui protège la communauté. »
        </p>
      </>
    ),
    buttonText: 'Lancer la simulation',
  },
};

export const IntroOverlay = () => {
  const { phase, nextPhase } = useSimulationStore();
  const { setCurrentScene } = useNirdStore();
  
  const isVisible = phase === 'introVillage' || phase === 'introAttack' || phase === 'introShield';
  
  if (!isVisible) return null;
  
  const content = introTexts[phase];
  
  const handleButtonClick = () => {
    if (phase === 'introShield') {
      // Navigate to simulator page
      setCurrentScene('simulator');
    } else {
      nextPhase();
    }
  };
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={phase}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 100 }}
        transition={{ duration: 0.5, type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed right-4 top-20 z-50 pointer-events-none"
      >
        <div className="pointer-events-auto w-full max-w-md">
          <Card className="glass-panel border-2 border-primary/20 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center bg-gradient-to-r from-primary via-purple-500 to-green-500 bg-clip-text text-transparent">
                {content.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-base leading-relaxed text-white max-h-[60vh] overflow-y-auto">
                {content.text}
              </div>
              <div className="flex justify-center pt-2">
                <Button
                  onClick={handleButtonClick}
                  size="lg"
                  className="min-w-[180px] text-base"
                >
                  {content.buttonText}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

