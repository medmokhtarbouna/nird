import { Helmet } from 'react-helmet-async';
import { NirdExperience } from '@/components/NirdExperience';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>NIRD - Numérique Inclusif, Responsable, Durable</title>
        <meta 
          name="description" 
          content="Découvrez le village numérique résistant NIRD. Une expérience immersive 3D pour explorer les alternatives aux Big Tech et adopter un numérique plus responsable." 
        />
        <meta name="keywords" content="numérique responsable, inclusion numérique, durabilité, Linux, open source, sobriété numérique, NIRD" />
        <meta property="og:title" content="NIRD - Le Village Numérique Résistant" />
        <meta property="og:description" content="Explorez un univers 3D interactif dédié au numérique inclusif, responsable et durable." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://nird.fr" />
      </Helmet>
      <NirdExperience />
    </>
  );
};

export default Index;
