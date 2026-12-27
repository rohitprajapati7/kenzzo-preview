import type { Stat } from '@/types/content';
import { useCountUp } from '@/hooks/useCountUp';
import { useReveal } from '@/hooks/useReveal';
import { formatNumber } from '@/utils/format';

export function StatItem({ stat, index }: { stat: Stat; index: number }) {
  const reveal = useReveal(index * 90);
  const value = useCountUp(stat.value, reveal['data-reveal'] === 'shown');
  return (
    <div {...reveal} className="border-l border-line pl-5 sm:pl-7">
      <p className="font-display-tight text-display-xl text-bone">
        {/* Screen readers get the final value, not the animation. */}
        <span aria-hidden="true">
          {formatNumber(value)}
          <span className="text-accent">{stat.suffix}</span>
        </span>
        <span className="sr-only">
          {formatNumber(stat.value)}
          {stat.suffix}
        </span>
      </p>
      <p className="mt-3 text-sm uppercase tracking-[0.14em] text-mute">{stat.label}</p>
    </div>
  );
}
