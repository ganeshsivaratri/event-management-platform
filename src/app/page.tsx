/**
 * page.tsx (home "/") — Marketing landing page for the platform itself.
 * This page only CONNECTS the home parts in order:
 * HomeHeader (nav) → HomeHero (headline + CTAs) → FeatureGrid (cards).
 * Each part lives in src/components/home/.
 */
import HomeHeader from "@/components/home/HomeHeader";
import HomeHero from "@/components/home/HomeHero";
import FeatureGrid from "@/components/home/FeatureGrid";

export default function HomePage() {
  return (
    <main>
      <HomeHeader />
      <HomeHero />
      <FeatureGrid />
    </main>
  );
}
