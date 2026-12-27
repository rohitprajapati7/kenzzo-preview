import { Check } from 'lucide-react';

/** Strip listing benefits included with every plan. */
export function PlanInclusions({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="mt-16 rounded-xs border border-line bg-ink-900 p-7 sm:p-9">
      <h3 className="eyebrow text-bone">Included with every plan</h3>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm text-mute">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={2.5} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
