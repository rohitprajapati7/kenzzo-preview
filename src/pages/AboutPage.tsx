import { amenities, content } from '@/content';
import { Seo } from '@/components/common/Seo';
import { Container } from '@/components/ui/Container';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FacilityCard } from '@/components/cards/FacilityCard';
import { CtaBand } from '@/components/sections/CtaBand';
import { FacilitiesSection } from '@/components/sections/FacilitiesSection';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { PageHero } from '@/components/sections/PageHero';
import { SplitFeature } from '@/components/sections/SplitFeature';

export default function AboutPage() {
  const { about, pageHeroes, facilities, home } = content;
  return (
    <>
      <Seo
        title="About Us"
        description="Our story, mission and coaching philosophy — and the facilities and standards that set our club apart."
      />
      <PageHero {...pageHeroes.about} />

      <SplitFeature
        id="story-title"
        index={1}
        eyebrow="Our story"
        title={about.story.title}
        body={about.story.body}
        image={about.story.image}
      >
        <figure className="border-l-2 border-accent pl-6">
          <blockquote className="text-lg font-medium leading-relaxed text-bone">“{about.mission}”</blockquote>
          <figcaption className="eyebrow mt-4 text-mute">Our mission</figcaption>
        </figure>
      </SplitFeature>

      <Section aria-labelledby="philosophy-title" tone="raised">
        <Container>
          <SectionHeading id="philosophy-title" index={2} eyebrow="Philosophy" title={about.philosophy.title} />
          <div className="mb-14 aspect-[16/9] overflow-hidden rounded-xs bg-ink-850 lg:aspect-[21/9]">
            <ResponsiveImage
              image={about.philosophy.image}
              sizes="(min-width: 1320px) 1224px, 100vw"
              className="size-full object-cover"
            />
          </div>
          <FeatureGrid features={about.philosophy.pillars} columns={3} />
        </Container>
      </Section>

      <Section aria-labelledby="highlights-title">
        <Container>
          <SectionHeading id="highlights-title" index={3} eyebrow="Highlights" title="What sets us apart" />
          <FeatureGrid features={about.highlights} columns={4} />
        </Container>
      </Section>

      <FacilitiesSection
        index={4}
        tone="raised"
        mosaic
        facilities={facilities}
        title="Facilities & equipment"
        description="Over 10,000 sq ft of training space, laid out in dedicated zones so you can train without waiting."
      >
        {amenities.length > 0 && (
          <div className="mt-16 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {amenities.map((a, i) => (
              <FacilityCard key={a.id} facility={a} index={i} />
            ))}
          </div>
        )}
      </FacilitiesSection>

      <Section aria-labelledby="reasons-title">
        <Container>
          <SectionHeading id="reasons-title" index={5} eyebrow="Why choose us" title="Why members stay" />
          <FeatureGrid features={about.reasons} columns={4} numbered />
        </Container>
      </Section>

      <CtaBand {...home.cta} />
    </>
  );
}
