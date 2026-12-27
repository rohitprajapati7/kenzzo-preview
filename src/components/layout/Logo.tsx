import { Link } from 'react-router';
import { gymConfig } from '@/config/gym.config';
import { paths } from '@/config/site';
import { cn } from '@/utils/cn';

interface LogoProps {
  className?: string;
  onClick?: () => void;
}

/** Brand mark: a text wordmark by default, or the configured logo image. */
export function Logo({ className, onClick }: LogoProps) {
  const { logo, name } = gymConfig.brand;
  return (
    <Link
      to={paths.home}
      onClick={onClick}
      className={cn('inline-flex items-center gap-2.5', className)}
      aria-label={`${name} — home`}
    >
      {logo.type === 'image' ? (
        <img src={logo.src} alt={logo.alt} className="h-8 w-auto" />
      ) : (
        <>
          <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-xs bg-accent">
            <svg viewBox="0 0 24 24" className="size-5 text-accent-fg" fill="currentColor">
              <path d="M4 6h3v12H4zM17 6h3v12h-3zM1.5 9H4v6H1.5zM20 9h2.5v6H20zM7 10.5h10v3H7z" />
            </svg>
          </span>
          <span className="font-display-tight text-[1.6rem] leading-none tracking-wide">{name}</span>
        </>
      )}
    </Link>
  );
}
