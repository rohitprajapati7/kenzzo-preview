import type { Stat } from '@/types/content';
import { Container } from '@/components/ui/Container';
import { SampleLabel } from '@/components/ui/SampleLabel';
import { Section } from '@/components/ui/Section';
import { StatItem } from '@/components/cards/StatItem';

export function StatsBand({ stats }: { stats: Stat[] }) {
  if (stats.length === 0) return null;
  return (
    <Section aria-label="Key figures" tone="raised" spacing="compact" className="border-y border-line">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatItem key={stat.id} stat={stat} index={i} />
          ))}
        </div>
        <SampleLabel show={stats.some((s) => s.isSample)} className="mt-10">
          Demo figures
        </SampleLabel>
      </Container>
    </Section>
  );
}
