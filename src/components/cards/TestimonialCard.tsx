import { Quote, Star } from 'lucide-react';
import type { Testimonial } from '@/types/content';
import { useReveal } from '@/hooks/useReveal';
import { SampleLabel } from '@/components/ui/SampleLabel';

export function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  const reveal = useReveal<HTMLElement>(index * 90);
  return (
    <figure {...reveal} className="flex h-full w-full flex-col rounded-xs border border-line bg-ink-900 p-7 sm:p-8">
      <div className="flex items-center justify-between">
        <Quote aria-hidden="true" className="size-8 text-accent" strokeWidth={1.5} />
        {testimonial.rating && (
          <p className="flex gap-0.5" aria-label={`Rated ${testimonial.rating} out of 5`}>
            {Array.from({ length: testimonial.rating }, (_, i) => (
              <Star key={i} aria-hidden="true" className="size-4 fill-accent text-accent" />
            ))}
          </p>
        )}
      </div>
      <blockquote className="mt-6 flex-1 text-lg leading-relaxed text-bone">“{testimonial.quote}”</blockquote>
      <figcaption className="mt-8 border-t border-line pt-6">
        <p className="font-semibold">{testimonial.name}</p>
        <p className="mt-1 text-sm text-mute">{testimonial.meta}</p>
        <SampleLabel show={testimonial.isSample} className="mt-3">
          Sample review
        </SampleLabel>
      </figcaption>
    </figure>
  );
}
