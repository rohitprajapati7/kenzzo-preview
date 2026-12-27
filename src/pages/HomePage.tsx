import { content, hasBranches } from '@/content';
import { pageEnabled, paths } from '@/config/site';
import { BranchesSection } from '@/components/sections/BranchesSection';
import { Seo } from '@/components/common/Seo';
import { ButtonLink } from '@/components/ui/Button';
import { CtaBand } from '@/components/sections/CtaBand';
import { FacilitiesSection } from '@/components/sections/FacilitiesSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { HomeHero } from '@/components/sections/HomeHero';
import { Marquee } from '@/components/sections/Marquee';
import { PlansSection } from '@/components/sections/PlansSection';
import { ProgramsSection } from '@/components/sections/ProgramsSection';
import { SplitFeature } from '@/components/sections/SplitFeature';
import { StatsBand } from '@/components/sections/StatsBand';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { TrainersSection } from '@/components/sections/TrainersSection';

export default function HomePage() {
  const { home, branches, programs, trainers, plans, facilities, testimonials, faqs, stats } = content;
  const featuredPrograms = programs.filter((p) => p.featured);
  const featuredTrainers = trainers.filter((t) => t.featured);

  return (
    <>
      <Seo />
      <HomeHero hero={home.hero} />
      <Marquee items={home.marquee} />

      <SplitFeature
        id="intro-title"
        index={1}
        eyebrow={home.intro.eyebrow}
        title={home.intro.title}
        body={home.intro.body}
        image={home.intro.image}
      >
        <ButtonLink to={paths.about} variant="secondary" arrow>
          Our story
        </ButtonLink>
      </SplitFeature>

      <StatsBand stats={stats} />

      <ProgramsSection
        index={2}
        programs={featuredPrograms.length ? featuredPrograms : programs.slice(0, 3)}
        action={
          <ButtonLink to={paths.programs} variant="ghost" arrow>
            All programs
          </ButtonLink>
        }
      />

      <FacilitiesSection
        index={3}
        tone="raised"
        facilities={facilities.slice(0, 3)}
        action={
          <ButtonLink to={paths.about} variant="ghost" arrow>
            Tour the club
          </ButtonLink>
        }
      />

      <PlansSection
        index={4}
        plans={plans}
        action={
          <ButtonLink to={paths.membership} variant="ghost" arrow>
            Compare plans
          </ButtonLink>
        }
      />

      {pageEnabled.trainers && (
        <TrainersSection
          index={5}
          tone="raised"
          trainers={featuredTrainers.length ? featuredTrainers : trainers.slice(0, 3)}
          action={
            <ButtonLink to={paths.trainers} variant="ghost" arrow>
              All coaches
            </ButtonLink>
          }
        />
      )}

      {hasBranches && (
        <BranchesSection
          index={6}
          branches={branches}
          action={
            <ButtonLink to={paths.branches} variant="ghost" arrow>
              All branches
            </ButtonLink>
          }
        />
      )}

      <TestimonialsSection index={7} testimonials={testimonials} />
      <FaqSection index={8} faqs={faqs} tone="raised" />
      <CtaBand {...home.cta} />
    </>
  );
}
