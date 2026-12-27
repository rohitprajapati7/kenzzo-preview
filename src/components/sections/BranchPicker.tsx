import { useId, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { ArrowRight } from 'lucide-react';
import type { Branch } from '@/types/content';
import { cn } from '@/utils/cn';

interface BranchPickerProps {
  branches: Branch[];
  label?: string;
  className?: string;
}

/** "Choose your branch" select that opens the branch page. Grouped by city. */
export function BranchPicker({ branches, label = 'Find your nearest branch', className }: BranchPickerProps) {
  const id = useId();
  const navigate = useNavigate();
  const [value, setValue] = useState('');
  const cities = [...new Set(branches.map((b) => b.city))];

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const branch = branches.find((b) => b.id === value);
    if (branch) navigate(branch.path);
  };

  return (
    <form onSubmit={onSubmit} className={cn('w-full max-w-md', className)}>
      <label htmlFor={id} className="eyebrow mb-3 block text-mute">
        {label}
      </label>
      <div className="flex">
        <div className="relative flex-1">
          <select
            id={id}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            required
            className="h-13 w-full appearance-none rounded-l-xs border border-r-0 border-line-strong bg-ink-950/70 pr-10 pl-4 text-base text-bone backdrop-blur focus:border-accent focus:outline-none"
          >
            <option value="" disabled>
              Choose a branch
            </option>
            {cities.map((city) => (
              <optgroup key={city} label={city}>
                {branches
                  .filter((b) => b.city === city)
                  .map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-mute"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
        <button
          type="submit"
          className="flex h-13 items-center gap-2 rounded-r-xs bg-accent px-5 text-xs font-semibold uppercase tracking-[0.12em] text-accent-fg transition-colors hover:bg-bone"
        >
          Go <ArrowRight aria-hidden="true" className="size-4" />
          <span className="sr-only"> to branch page</span>
        </button>
      </div>
    </form>
  );
}
