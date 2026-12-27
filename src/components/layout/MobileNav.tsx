import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router';
import { MessageCircle, Phone, X } from 'lucide-react';
import { gymConfig } from '@/config/gym.config';
import { contactHref, navItems, paths, wideNav } from '@/config/site';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { getWhatsAppLink } from '@/services/whatsapp/whatsappService';
import { toTelHref } from '@/utils/format';
import { cn } from '@/utils/cn';
import { ButtonAnchor, ButtonLink } from '@/components/ui/Button';
import { Logo } from './Logo';

interface MobileNavProps {
  id: string;
  open: boolean;
  onClose: () => void;
}

const links = [{ label: 'Home', to: paths.home }, ...navItems];

/** Full-screen mobile menu with focus trap, Escape to close and scroll lock. */
export function MobileNav({ id, open, onClose }: MobileNavProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    // Wait a frame so the panel is visible before moving focus into it.
    const frame = requestAnimationFrame(() => panel?.querySelector<HTMLElement>('a, button')?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      id={id}
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      inert={!open}
      className={cn(
        'fixed inset-0 z-50 flex flex-col bg-ink-950 duration-500 ease-out-expo',
        wideNav ? 'xl:hidden' : 'lg:hidden',
        // Visibility flips instantly on open (so focus can move in) and after the fade on close.
        open ? 'visible opacity-100 transition-opacity' : 'invisible opacity-0 transition-[opacity,visibility]',
      )}
    >
      <div className="flex h-18 items-center justify-between border-b border-line px-5 sm:px-8">
        <Logo onClick={onClose} />
        <button
          type="button"
          onClick={onClose}
          className="-mr-2 flex size-11 items-center justify-center rounded-xs text-bone transition-colors hover:text-accent"
        >
          <X className="size-6" />
          <span className="sr-only">Close menu</span>
        </button>
      </div>

      <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-8 sm:px-8">
        <ul className="flex flex-col">
          {links.map((item, i) => (
            <li
              key={item.to}
              className={cn(
                'transition-[opacity,transform] duration-700 ease-out-expo',
                open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
              )}
              style={{ transitionDelay: open ? `${80 + i * 45}ms` : '0ms' }}
            >
              <NavLink
                to={item.to}
                end={item.to === paths.home}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    'font-display-tight flex items-baseline gap-4 border-b border-line py-4 text-[2.5rem] transition-colors sm:text-5xl',
                    isActive ? 'text-accent' : 'text-bone hover:text-accent',
                  )
                }
              >
                <span className="font-sans text-xs font-semibold tracking-[0.2em] text-mute">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-col gap-3 border-t border-line px-5 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8">
        <ButtonLink to={contactHref({ interest: 'trial' })} onClick={onClose} size="lg" fullWidth arrow>
          Book a free trial
        </ButtonLink>
        <div className="grid grid-cols-2 gap-3">
          <ButtonAnchor
            href={toTelHref(gymConfig.contact.phone)}
            variant="secondary"
            icon={<Phone aria-hidden="true" className="size-4" />}
          >
            Call
          </ButtonAnchor>
          <ButtonAnchor
            href={getWhatsAppLink()}
            variant="secondary"
            icon={<MessageCircle aria-hidden="true" className="size-4" />}
          >
            WhatsApp
          </ButtonAnchor>
        </div>
      </div>
    </div>
  );
}
