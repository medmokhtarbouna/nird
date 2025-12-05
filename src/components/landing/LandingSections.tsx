import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { NirdButton } from '@/components/ui/NirdButton';
import { useNirdStore } from '@/store/useNirdStore';
import { 
  Globe, 
  Shield, 
  Leaf, 
  Eye, 
  FlaskConical, 
  Users, 
  MapPin, 
  Calculator, 
  Users2,
  TrendingUp,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export const LandingSections = () => {
  const { setCurrentScene, setOverlayContent, setShowOverlay } = useNirdStore();

  const handleVillageClick = () => {
    setCurrentScene('village');
  };

  const handleSimulatorClick = () => {
    setCurrentScene('simulator');
  };

  const handleCommunityClick = () => {
    setOverlayContent('community');
    setShowOverlay(true);
  };

  return (
    <div className="relative z-10 bg-background">
      {/* Section 2: Pourquoi NIRD ? */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-gradient-nird">
              Pourquoi avons-nous besoin de NIRD ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Dans de nombreux établissements, les ordinateurs sont remplacés alors qu'ils fonctionnent encore, 
              les licences logicielles coûtent cher, et les données des élèves sont hébergées loin de leur territoire. 
              NIRD propose une autre voie : faire du numérique un bien commun, au service de l'éducation et de l'environnement.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Globe className="w-8 h-8" />,
                title: 'Numérique Inclusif',
                description: 'Garantir à chaque élève un accès réel aux outils numériques : reconditionner des ordinateurs, organiser des prêts de matériel, proposer des solutions adaptées aux contextes sociaux et géographiques des familles.',
                color: '#0ea5e9',
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'Numérique Responsable',
                description: 'Choisir des solutions qui respectent les données et les personnes : logiciels libres, services souverains, transparence sur le traitement des informations et pédagogie autour des enjeux de vie privée.',
                color: '#895af6',
              },
              {
                icon: <Leaf className="w-8 h-8" />,
                title: 'Numérique Durable',
                description: 'Allonger la durée de vie des équipements, éviter le gaspillage, limiter les renouvellements forcés et réduire l\'empreinte écologique du numérique à l\'échelle de l\'établissement.',
                color: '#22c55e',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="glass-panel border-2 border-primary/20 h-full hover:border-primary/40 transition-all">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div style={{ color: item.color }}>{item.icon}</div>
                      <CardTitle className="text-xl">{item.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Comment ça marche ? */}
      <section className="py-20 px-4 md:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-gradient-nird">
              Comment fonctionne la plateforme NIRD ?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Eye className="w-10 h-10" />,
                step: '1',
                title: 'Observer',
                description: 'Le Village vous permet de visualiser votre établissement comme une petite communauté numérique : salles, équipements, usages et acteurs clés.',
                color: '#0ea5e9',
              },
              {
                icon: <FlaskConical className="w-10 h-10" />,
                step: '2',
                title: 'Expérimenter',
                description: 'Le Simulateur vous aide à tester des scénarios : migration vers Linux, reconditionnement d\'ordinateurs, changement de fournisseur cloud, mise en place de formations, etc.',
                color: '#895af6',
              },
              {
                icon: <Users className="w-10 h-10" />,
                step: '3',
                title: 'Agir ensemble',
                description: 'La Communauté NIRD rassemble des ressources, des retours d\'expérience, des guides pratiques et des idées d\'actions à mettre en œuvre avec les élèves, les équipes techniques et les collectivités.',
                color: '#22c55e',
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div 
                  className="absolute -top-4 -left-4 w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-2xl z-10 shadow-lg"
                  style={{ 
                    backgroundColor: `${item.color}30`,
                    color: item.color,
                    border: `2px solid ${item.color}`
                  }}
                >
                  {item.step}
                </div>
                <Card className="glass-panel border-2 border-primary/20 h-full pt-8 hover:border-primary/40 transition-all relative z-0">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div style={{ color: item.color }}>{item.icon}</div>
                      <CardTitle className="text-2xl">{item.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Les expériences NIRD */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-gradient-nird">
              Trois expériences complémentaires
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <MapPin className="w-8 h-8" />,
                title: 'Village',
                description: 'Explorez une représentation interactive de votre établissement comme un village numérique. Identifiez les zones de dépendance aux Big Tech et les leviers de transformation possibles.',
                cta: 'Voir le Village',
                onClick: handleVillageClick,
                color: '#0ea5e9',
              },
              {
                icon: <Calculator className="w-8 h-8" />,
                title: 'Simulateur',
                description: 'Jouez avec des décisions concrètes : réemploi d\'ordinateurs, choix d\'OS, stratégie cloud, formation des équipes… et observez l\'impact sur un score NIRD et sur la dépendance aux grandes plateformes.',
                cta: 'Lancer le Simulateur',
                onClick: handleSimulatorClick,
                color: '#895af6',
              },
              {
                icon: <Users2 className="w-8 h-8" />,
                title: 'Communauté',
                description: 'Partagez des ressources, des scripts, des fiches projets, des témoignages d\'élèves et d\'enseignants. Inspirez-vous des autres établissements pour construire votre propre trajectoire NIRD.',
                cta: 'Découvrir la Communauté',
                onClick: handleCommunityClick,
                color: '#22c55e',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="glass-panel border-2 border-primary/20 h-full hover:border-primary/40 transition-all cursor-pointer group flex flex-col" onClick={item.onClick}>
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div style={{ color: item.color }}>{item.icon}</div>
                      <CardTitle className="text-xl">{item.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-1 space-y-4">
                    <p className="text-muted-foreground leading-relaxed flex-1">{item.description}</p>
                    <div className="mt-auto">
                      <NirdButton
                        variant="outline"
                        size="sm"
                        className="w-full group-hover:scale-105 transition-transform"
                      >
                        <span className="flex items-center justify-center gap-2">
                          {item.cta}
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </NirdButton>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Pour qui ? */}
      <section className="py-20 px-4 md:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-gradient-nird">
              À qui s'adresse NIRD ?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Équipes de direction',
                description: 'Pour mieux comprendre les enjeux budgétaires, juridiques et stratégiques du numérique dans l\'établissement, et prendre des décisions éclairées.',
              },
              {
                title: 'Enseignants et personnels éducatifs',
                description: 'Pour imaginer des projets pédagogiques autour du reconditionnement, des logiciels libres, de la citoyenneté numérique et de l\'environnement.',
              },
              {
                title: 'Élèves et éco-délégués',
                description: 'Pour devenir acteurs de la transformation : participer à la remise en état d\'ordinateurs, documenter des usages, animer des ateliers et expliquer les enjeux aux autres.',
              },
              {
                title: 'Techniciens et administrateurs systèmes',
                description: 'Pour explorer des architectures plus sobres, plus maîtrisées, et partager des bonnes pratiques au sein de la communauté.',
              },
              {
                title: 'Collectivités et partenaires',
                description: 'Pour évaluer les bénéfices d\'une stratégie numérique plus autonome, durable et inclusive à l\'échelle d\'un territoire.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="glass-panel border-2 border-primary/20 h-full hover:border-primary/40 transition-all">
                  <CardHeader>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed text-sm">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Impact et bénéfices */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-gradient-nird">
              Quels bénéfices pour votre établissement ?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {[
              'Réduire les coûts liés aux licences et aux renouvellements matériels.',
              'Augmenter la durée de vie des équipements existants grâce au reconditionnement.',
              'Limiter la dépendance aux grandes plateformes et reprendre la main sur les choix numériques.',
              'Impliquer les élèves dans des projets concrets, techniques et citoyens.',
              'Renforcer la cohérence entre politique numérique, transition écologique et missions éducatives.',
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-start gap-3 glass-panel rounded-lg p-4"
              >
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-white">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Appel à l'action final */}
      <section className="py-20 px-4 md:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gradient-nird">
              Prêt à imaginer votre propre Village Numérique Résistant ?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Commencez par explorer le Village, puis testez vos choix dans le Simulateur. 
              Partagez ensuite vos résultats et vos idées avec la Communauté NIRD. 
              Chaque établissement peut devenir un exemple de numérique émancipateur.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <NirdButton size="lg" onClick={handleVillageClick} className="group">
                <span className="flex items-center gap-2">
                  Explorer le Village
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </span>
              </NirdButton>
              <NirdButton size="lg" variant="outline" onClick={handleSimulatorClick} className="group">
                <span className="flex items-center gap-2">
                  Lancer le Simulateur
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </span>
              </NirdButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 md:px-8 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              Projet réalisé dans le cadre de la Nuit de l'Info 2025, autour de la démarche NIRD – Numérique Inclusif, Responsable, Durable.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-end">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Mentions légales
              </a>
              <button
                onClick={() => {
                  setOverlayContent('accessibility');
                  setShowOverlay(true);
                }}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Accessibilité
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

