import { useState } from 'react';
import { Info, X } from 'lucide-react';
import { gymConfig } from '@/config/gym.config';

const STORAGE_KEY = 'demo-notice-dismissed';

const readDismissed = () => {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
};

/** Small dismissible notice explaining that this is a demo build. Shown only in demo mode. */
export function DemoNotice() {
  const [dismissed, setDismissed] = useState(readDismissed);
  const { demoMode, demoNotice } = gymConfig.features;
  if (!demoMode || dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* storage unavailable: dismiss for this page view only */
    }
  };

  return (
    <aside
      aria-label="Demo notice"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 right-22 z-30 flex items-start gap-3 rounded-xs border border-line-strong bg-ink-850/95 p-3 text-xs sm:p-4 sm:text-sm shadow-2xl backdrop-blur sm:right-auto sm:left-6 sm:bottom-6 sm:max-w-sm"
    >
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
      <p className="text-mute">
        {demoNotice ? (
          demoNotice
        ) : (
          <>
            <span className="font-semibold text-bone">Demo website.</span>{' '}
            <span className="sm:hidden">Sample content; forms don’t send data.</span>
            <span className="hidden sm:inline">
              Prices, figures, profiles and reviews are sample content, and forms do not send data.
            </span>
          </>
        )}
      </p>
      <button
        type="button"
        onClick={dismiss}
        className="-m-2 flex size-9 shrink-0 items-center justify-center rounded-xs text-mute transition-colors hover:text-bone"
      >
        <X aria-hidden="true" className="size-4" />
        <span className="sr-only">Dismiss demo notice</span>
      </button>
    </aside>
  );
}
