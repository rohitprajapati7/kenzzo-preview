import { cn } from '@/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'whatsapp';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const base =
  'group/btn relative inline-flex items-center justify-center gap-2.5 font-semibold uppercase tracking-[0.12em] whitespace-nowrap rounded-xs transition-[background-color,color,border-color,transform] duration-300 ease-out-expo active:translate-y-px disabled:pointer-events-none disabled:opacity-60 select-none';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-fg hover:bg-bone',
  secondary: 'border border-line-strong text-bone hover:border-bone hover:bg-bone hover:text-ink-950',
  ghost: 'text-bone underline decoration-line-strong underline-offset-8 hover:decoration-accent !px-0',
  whatsapp: 'bg-whatsapp text-ink-950 hover:bg-bone',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-4 text-[0.6875rem]',
  md: 'min-h-12 px-6 text-xs',
  lg: 'min-h-14 px-8 text-[0.8125rem]',
};

export function buttonClasses({ variant = 'primary', size = 'md', fullWidth }: ButtonStyleProps = {}, extra?: string) {
  return cn(base, variants[variant], sizes[size], fullWidth && 'w-full', extra);
}
