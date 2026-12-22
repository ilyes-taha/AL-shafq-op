import AboutHero from '../components/about/AboutHero';
import OriginSection from '../components/about/OriginSection';
import AtelierSection from '../components/about/AtelierSection';
import PrinciplesSection from '../components/about/PrinciplesSection';
import MaterialsSection from '../components/about/MaterialsSection';
import AboutClosing from '../components/about/AboutClosing';
import {
  heroEntrance,
  pageChoreography,
} from '../animations/gsapAnimations';
import { useGsapScope } from '../hooks/useGsapScope';

export default function About() {
  const scopeRef = useGsapScope((root) => {
    heroEntrance(root);
    pageChoreography(root);
  });

  return (
    <div ref={scopeRef}>
      <AboutHero />
      <OriginSection />
      <AtelierSection />
      <PrinciplesSection />
      <MaterialsSection />
      <AboutClosing />
    </div>
  );
}
