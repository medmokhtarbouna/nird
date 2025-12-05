import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useSimulationStore } from '@/store/useSimulationStore';
import { simulateYear, type Decisions } from '@/lib/simulationEngine';

export const DecisionPanel = () => {
  const { phase, year, indicators, updateIndicators, incrementYear } = useSimulationStore();
  
  const [decisions, setDecisions] = useState<Decisions>({
    osStrategy: 'statusQuo',
    hardwarePolicy: 'buyNew',
    cloudStrategy: 'bigTech',
    training: 'none',
  });
  
  if (phase !== 'simulation') return null;
  
  const handleApplyDecisions = () => {
    const newIndicators = simulateYear(indicators, decisions);
    updateIndicators(newIndicators);
    incrementYear();
  };
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed right-0 top-0 h-full w-full max-w-md bg-background/95 backdrop-blur-lg border-l border-border shadow-2xl z-40 overflow-y-auto"
      >
        <div className="p-6 space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">Année {year}</h2>
            <p className="text-white">
              Prenez des décisions pour améliorer le score NIRD de votre école.
            </p>
          </div>
          
          {/* OS Strategy */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Stratégie OS</CardTitle>
              <CardDescription className="text-white">
                Choisissez votre stratégie de système d'exploitation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={decisions.osStrategy}
                onValueChange={(value) =>
                  setDecisions({ ...decisions, osStrategy: value as Decisions['osStrategy'] })
                }
              >
                <div className="flex items-center space-x-2 py-2">
                  <RadioGroupItem value="statusQuo" id="os-statusQuo" />
                  <Label htmlFor="os-statusQuo" className="cursor-pointer flex-1">
                    <div className="font-medium">Statut quo</div>
                    <div className="text-sm text-white">
                      Continuer avec Windows
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 py-2">
                  <RadioGroupItem value="linux10" id="os-linux10" />
                  <Label htmlFor="os-linux10" className="cursor-pointer flex-1">
                    <div className="font-medium">Migration partielle (10%)</div>
                    <div className="text-sm text-white">
                      Tester Linux sur quelques machines
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 py-2">
                  <RadioGroupItem value="linuxMassive" id="os-linuxMassive" />
                  <Label htmlFor="os-linuxMassive" className="cursor-pointer flex-1">
                    <div className="font-medium">Migration massive</div>
                    <div className="text-sm text-white">
                      Adopter Linux à grande échelle
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
          
          {/* Hardware Policy */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Politique matériel</CardTitle>
              <CardDescription className="text-white">
                Comment renouveler le parc informatique ?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={decisions.hardwarePolicy}
                onValueChange={(value) =>
                  setDecisions({ ...decisions, hardwarePolicy: value as Decisions['hardwarePolicy'] })
                }
              >
                <div className="flex items-center space-x-2 py-2">
                  <RadioGroupItem value="buyNew" id="hw-buyNew" />
                  <Label htmlFor="hw-buyNew" className="cursor-pointer flex-1">
                    <div className="font-medium">Achat neuf</div>
                    <div className="text-sm text-white">
                      Renouveler avec du matériel neuf
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 py-2">
                  <RadioGroupItem value="recondition" id="hw-recondition" />
                  <Label htmlFor="hw-recondition" className="cursor-pointer flex-1">
                    <div className="font-medium">Réemploi</div>
                    <div className="text-sm text-white">
                      Réparer et réutiliser l'existant
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
          
          {/* Cloud Strategy */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Stratégie Cloud</CardTitle>
              <CardDescription className="text-white">
                Où héberger vos données et services ?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={decisions.cloudStrategy}
                onValueChange={(value) =>
                  setDecisions({ ...decisions, cloudStrategy: value as Decisions['cloudStrategy'] })
                }
              >
                <div className="flex items-center space-x-2 py-2">
                  <RadioGroupItem value="bigTech" id="cloud-bigTech" />
                  <Label htmlFor="cloud-bigTech" className="cursor-pointer flex-1">
                    <div className="font-medium">Big Tech</div>
                    <div className="text-sm text-white">
                      Utiliser les services des géants du numérique
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 py-2">
                  <RadioGroupItem value="sovereign" id="cloud-sovereign" />
                  <Label htmlFor="cloud-sovereign" className="cursor-pointer flex-1">
                    <div className="font-medium">Souverain / Libre</div>
                    <div className="text-sm text-white">
                      Solutions libres et souveraines
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
          
          {/* Training */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Formation & Sensibilisation</CardTitle>
              <CardDescription className="text-white">
                Comment former la communauté ?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={decisions.training}
                onValueChange={(value) =>
                  setDecisions({ ...decisions, training: value as Decisions['training'] })
                }
              >
                <div className="flex items-center space-x-2 py-2">
                  <RadioGroupItem value="none" id="training-none" />
                  <Label htmlFor="training-none" className="cursor-pointer flex-1">
                    <div className="font-medium">Aucune</div>
                    <div className="text-sm text-white">
                      Pas de formation spécifique
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 py-2">
                  <RadioGroupItem value="teachers" id="training-teachers" />
                  <Label htmlFor="training-teachers" className="cursor-pointer flex-1">
                    <div className="font-medium">Formation enseignants</div>
                    <div className="text-sm text-white">
                      Workshops pour les enseignants
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 py-2">
                  <RadioGroupItem value="clubNIRD" id="training-clubNIRD" />
                  <Label htmlFor="training-clubNIRD" className="cursor-pointer flex-1">
                    <div className="font-medium">Club NIRD</div>
                    <div className="text-sm text-white">
                      Formation communautaire complète
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
          
          <Button
            onClick={handleApplyDecisions}
            size="lg"
            className="w-full"
          >
            Appliquer les décisions pour l'année {year}
          </Button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

