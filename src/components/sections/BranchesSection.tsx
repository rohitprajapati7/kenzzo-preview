import { useState, type ReactNode } from 'react';
import type { Branch } from '@/types/content';
import { cn } from '@/utils/cn';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SwipeRow } from '@/components/ui/SwipeRow';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BranchCard } from '@/components/cards/BranchCard';

interface BranchesSectionProps {
  branches: Branch[];
  index?: number;
  eyebrow?: string;
  title?: string;
  description?: string;
  action?: ReactNode;
  tone?: 'default' | 'raised';
  /** Show city filter buttons when branches span several cities. */
  filterable?: boolean;
  /** Swipeable row on phones (saves space on long pages). Set false for a full vertical list. */
  swipe?: boolean;
  /** Use h1-level heading id for pages without a separate hero title. */
  headingId?: string;
}

const ALL = 'All';

export function BranchesSection({
  branches,
  index,
  eyebrow = 'Branches',
  title = 'Find your nearest club',
  description = 'Call, chat on WhatsApp or get directions to any branch in one tap.',
  action,
  tone,
  filterable = true,
  swipe = true,
  headingId = 'branches-title',
}: BranchesSectionProps) {
  const cities = [...new Set(branches.map((b) => b.city))];
  const [city, setCity] = useState(ALL);
  const visible = city === ALL ? branches : branches.filter((b) => b.city === city);
  if (branches.length === 0) return null;

  return (
    <Section aria-labelledby={headingId} tone={tone}>
      <Container>
        <SectionHeading
          id={headingId}
          index={index}
          eyebrow={eyebrow}
          title={title}
          description={description}
          action={action}
        />

        {filterable && cities.length > 1 && (
          <div role="group" aria-label="Filter branches by city" className="-mt-4 mb-10 flex flex-wrap gap-2">
            {[ALL, ...cities].map((c) => {
              const count = c === ALL ? branches.length : branches.filter((b) => b.city === c).length;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={city === c}
                  onClick={() => setCity(c)}
                  className={cn(
                    'min-h-11 rounded-xs border px-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300',
                    city === c
                      ? 'border-accent bg-accent text-accent-fg'
                      : 'border-line-strong text-mute hover:border-white/40 hover:text-bone',
                  )}
                >
                  {c} <span className={city === c ? 'opacity-70' : 'text-mute/70'}>({count})</span>
                </button>
              );
            })}
          </div>
        )}

        <p className="sr-only" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? 'branch' : 'branches'}
          {city === ALL ? '' : ` in ${city}`}
        </p>
        {swipe ? (
          <SwipeRow gridFrom="md" gridClassName="md:grid-cols-2 lg:grid-cols-3" label="Branches">
            {visible.map((branch, i) => (
              <BranchCard key={branch.id} branch={branch} index={i} />
            ))}
          </SwipeRow>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {visible.map((branch, i) => (
              <li key={branch.id} className="flex">
                <BranchCard branch={branch} index={i} />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </Section>
  );
}
