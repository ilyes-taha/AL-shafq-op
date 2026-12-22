import HomeHero from '../components/home/HomeHero';
import BrandIntro from '../components/home/BrandIntro';
import FeaturedCollections from '../components/home/FeaturedCollections';
import Craftsmanship from '../components/home/Craftsmanship';
import {
  heroEntrance,
  pageChoreography,
} from '../animations/gsapAnimations';
import { useGsapScope } from '../hooks/useGsapScope';

export default function Home() {
  const scopeRef = useGsapScope((root) => {
    heroEntrance(root);
    pageChoreography(root);
  });

  return (
    <div ref={scopeRef}>
      <HomeHero />
      <BrandIntro />
      <FeaturedCollections />
      <Craftsmanship />
    </div>
  );
}
