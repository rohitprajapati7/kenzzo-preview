import { gymConfig } from './gym.config';

/**
 * Applies brand colors from the gym config as CSS custom properties, which the
 * Tailwind theme reads. Runs once before the first render.
 */
export function applyBrandTheme(root: HTMLElement = document.documentElement) {
  const { accent, accentForeground } = gymConfig.brand.colors;
  root.style.setProperty('--brand-accent', accent);
  root.style.setProperty('--brand-accent-foreground', accentForeground);
}
