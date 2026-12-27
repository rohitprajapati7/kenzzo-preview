import type { Testimonial } from '@/types/content';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SwipeRow } from '@/components/ui/SwipeRow';
import { SampleLabel } from '@/components/ui/SampleLabel';
import { TestimonialCard } from '@/components/cards/TestimonialCard';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  index?: number;
  tone?: 'default' | 'raised';
}

export function TestimonialsSection({ testimonials, index, tone }: TestimonialsSectionProps) {
  if (testimonials.length === 0) return null;
  return (
    <Section aria-labelledby="testimonials-title" tone={tone}>
      <Container>
        <SectionHeading
          id="testimonials-title"
          index={index}
          eyebrow="Member stories"
          title="Real people. Real progress."
          description="What our members say about training with us."
        />
        {testimonials.length === 1 ? (
          <figure className="max-w-4xl border-l-2 border-accent pl-6 sm:pl-10">
            <blockquote className="font-display text-2xl leading-snug text-bone sm:text-3xl lg:text-4xl">
              “{testimonials[0].quote}”
            </blockquote>
            <figcaption className="mt-6 flex flex-wrap items-center gap-3 text-sm text-mute">
              <span className="font-semibold text-bone">{testimonials[0].name}</span>
              <span>{testimonials[0].meta}</span>
              <SampleLabel show={testimonials[0].isSample}>Sample review</SampleLabel>
            </figcaption>
          </figure>
        ) : (
          <SwipeRow gridFrom="lg" gridClassName="lg:grid-cols-3" label="Testimonials">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </SwipeRow>
        )}
      </Container>
    </Section>
  );
}
