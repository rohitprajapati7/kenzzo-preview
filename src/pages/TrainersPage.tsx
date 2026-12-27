import { content } from '@/content';
import { Seo } from '@/components/common/Seo';
import { CtaBand } from '@/components/sections/CtaBand';
import { PageHero } from '@/components/sections/PageHero';
import { TrainersSection } from '@/components/sections/TrainersSection';

export default function TrainersPage() {
  const { trainers, pageHeroes, home } = content;
  return (
    <>
      <Seo
        title="Our Trainers"
        description="Meet our certified coaches — specialists in strength, hypertrophy, conditioning, weight loss and group fitness."
      />
      <PageHero {...pageHeroes.trainers} />
      <TrainersSection
        index={1}
        trainers={trainers}
        detailed
        title="The coaching team"
        description="Every coach is certified, experienced and on the floor to help — not just to sell sessions."
      />
      <CtaBand
        title="Train one-to-one."
        body="Get a coach who writes your program, corrects your technique and keeps you accountable every session."
        image={home.cta.image}
      />
    </>
  );
}
