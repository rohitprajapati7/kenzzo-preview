import type { Trainer } from '@/types/content';
import { useReveal } from '@/hooks/useReveal';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { SampleLabel } from '@/components/ui/SampleLabel';

interface TrainerCardProps {
  trainer: Trainer;
  index: number;
  /** Show the full bio and certifications (Trainers page). */
  detailed?: boolean;
}

export function TrainerCard({ trainer, index, detailed }: TrainerCardProps) {
  const reveal = useReveal<HTMLElement>((index % 4) * 90);
  return (
    <article {...reveal} className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xs bg-ink-850">
        <ResponsiveImage
          image={trainer.image}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="size-full object-cover grayscale-[35%] transition-[transform,filter] duration-[1.2s] ease-out-expo group-hover:scale-105 group-hover:grayscale-0"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-950/80 to-transparent"
        />
        <p className="absolute bottom-4 left-4 flex items-baseline gap-1.5 rounded-xs bg-ink-950/80 px-3 py-1.5 backdrop-blur">
          <span className="font-display-tight text-xl text-accent">{trainer.experienceYears}</span>
          <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-bone">yrs experience</span>
        </p>
      </div>

      <div className="flex flex-1 flex-col pt-6">
        <p className="eyebrow text-accent">{trainer.role}</p>
        <h3 className="font-display-tight mt-2 text-display-sm">{trainer.name}</h3>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Specialisations">
          {trainer.specializations.map((s) => (
            <li key={s} className="rounded-xs border border-line-strong px-2.5 py-1 text-xs text-mute">
              {s}
            </li>
          ))}
        </ul>
        {detailed && (
          <>
            <p className="mt-5 leading-relaxed text-mute">{trainer.bio}</p>
            {trainer.certifications && trainer.certifications.length > 0 && (
              <p className="mt-4 text-sm text-bone/80">
                <span className="sr-only">Certifications: </span>
                {trainer.certifications.join(' · ')}
              </p>
            )}
          </>
        )}
        <SampleLabel show={trainer.isSample} className="mt-4">
          Sample profile
        </SampleLabel>
      </div>
    </article>
  );
}
