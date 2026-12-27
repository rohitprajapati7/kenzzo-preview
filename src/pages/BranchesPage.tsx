import { branchCities, content } from '@/content';
import { gymConfig } from '@/config/gym.config';
import { Seo } from '@/components/common/Seo';
import { BranchesSection } from '@/components/sections/BranchesSection';
import { CtaBand } from '@/components/sections/CtaBand';
import { PageHero } from '@/components/sections/PageHero';

export default function BranchesPage() {
  const { branches, pageHeroes, home } = content;
  const cities = branchCities.join(', ');
  return (
    <>
      <Seo
        title="Branches"
        description={`${branches.length} ${gymConfig.brand.name} branches in ${cities}. Timings, directions, phone and WhatsApp for every club.`}
      />
      <PageHero {...pageHeroes.branches} />
      <BranchesSection
        index={1}
        branches={branches}
        swipe={false}
        title={`${branches.length} clubs. One standard.`}
        description={`Train at any of our branches across ${cities}.`}
      />
      <CtaBand {...home.cta} />
    </>
  );
}
