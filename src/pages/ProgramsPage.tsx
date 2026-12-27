import { content } from '@/content';
import { Seo } from '@/components/common/Seo';
import { CtaBand } from '@/components/sections/CtaBand';
import { PageHero } from '@/components/sections/PageHero';
import { ProgramShowcase } from '@/components/sections/ProgramShowcase';

export default function ProgramsPage() {
  const { programs, pageHeroes, home } = content;
  return (
    <>
      <Seo
        title="Programs"
        description={`Coach-led programs: ${programs.map((p) => p.title).join(', ')}. Find the right training for your goals.`}
      />
      <PageHero {...pageHeroes.programs} />
      <ProgramShowcase programs={programs} />
      <CtaBand
        title="Not sure where to start?"
        body="Book a free trial and a coach will recommend the right program for your goals and experience."
        image={home.cta.image}
      />
    </>
  );
}
