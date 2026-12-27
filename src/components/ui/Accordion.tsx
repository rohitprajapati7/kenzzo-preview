import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Id of the item open on first render. */
  defaultOpenId?: string;
}

/** Single-open accordion following the WAI-ARIA disclosure pattern. */
export function Accordion({ items, defaultOpenId }: AccordionProps) {
  const [openId, setOpenId] = useState<string | undefined>(defaultOpenId);
  const baseId = useId();

  return (
    <div className="border-t border-line">
      {items.map((item) => {
        const open = item.id === openId;
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div key={item.id} className="border-b border-line">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? undefined : item.id)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left text-base font-semibold text-bone transition-colors hover:text-accent sm:text-lg"
              >
                <span>{item.title}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex size-9 shrink-0 items-center justify-center rounded-xs border border-line-strong transition-[transform,background-color,color,border-color] duration-500 ease-out-expo',
                    open && 'rotate-45 border-accent bg-accent text-accent-fg',
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                'grid transition-[grid-template-rows] duration-500 ease-out-expo',
                open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
            >
              <div className="overflow-hidden" inert={!open}>
                <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-mute">{item.content}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
