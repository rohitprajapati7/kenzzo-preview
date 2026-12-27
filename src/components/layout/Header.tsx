import { useCallback, useRef, useState } from 'react';
import { NavLink } from 'react-router';
import { Menu } from 'lucide-react';
import { contactHref, navItems, wideNav } from '@/config/site';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/utils/cn';
import { ButtonLink } from '@/components/ui/Button';
import { Logo } from './Logo';
import { MobileNav } from './MobileNav';

export function Header() {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500',
          scrolled ? 'border-b border-line bg-ink-950/85 backdrop-blur-xl' : 'border-b border-transparent',
        )}
      >
        <div className="mx-auto flex h-18 w-full max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-12">
          <Logo />

          <nav aria-label="Main" className={wideNav ? 'hidden xl:block' : 'hidden lg:block'}>
            <ul className={cn('flex items-center', wideNav ? 'gap-7' : 'gap-9')}>
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'relative py-2 text-[0.8125rem] font-medium uppercase tracking-[0.14em] transition-colors duration-300 hover:text-bone',
                        'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-accent after:transition-transform after:duration-500 after:ease-out-expo',
                        isActive ? 'text-bone after:scale-x-100' : 'text-mute after:scale-x-0 hover:after:scale-x-100',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ButtonLink to={contactHref({ interest: 'trial' })} size="sm" arrow>
                Free trial
              </ButtonLink>
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className={cn(
                '-mr-2 flex size-11 items-center justify-center rounded-xs text-bone transition-colors hover:text-accent',
                wideNav ? 'xl:hidden' : 'lg:hidden',
              )}
            >
              <Menu className="size-6" />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>
      <MobileNav id="mobile-nav" open={menuOpen} onClose={closeMenu} />
    </>
  );
}
