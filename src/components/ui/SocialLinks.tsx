import { gymConfig } from '@/config/gym.config';
import { cn } from '@/utils/cn';
import { SocialIcon } from './SocialIcon';

/** Icon links to the gym's social profiles from config. Renders nothing if none are set. */
export function SocialLinks({ className }: { className?: string }) {
  const { social } = gymConfig;
  if (social.length === 0) return null;
  return (
    <ul className={cn('flex gap-2', className)} aria-label="Social media">
      {social.map((s) => (
        <li key={s.platform}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-11 items-center justify-center rounded-xs border border-line-strong text-mute transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <SocialIcon platform={s.platform} className="size-5" />
            <span className="sr-only">{s.label} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
