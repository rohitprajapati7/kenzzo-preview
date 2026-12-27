import { Spinner } from '@/components/ui/Spinner';

/** Shown while a lazily loaded page is downloading. */
export function PageLoader() {
  return (
    <div role="status" className="flex min-h-[70svh] items-center justify-center">
      <Spinner className="size-6 text-accent" />
      <span className="sr-only">Loading page…</span>
    </div>
  );
}
