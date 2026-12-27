import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { buttonClasses, type ButtonStyleProps } from './buttonStyles';

interface ContentProps {
  children: ReactNode;
  /** Trailing arrow that nudges on hover. `external` uses a diagonal arrow. */
  arrow?: boolean | 'external';
  icon?: ReactNode;
}

function ButtonContent({ children, arrow, icon }: ContentProps) {
  const Arrow = arrow === 'external' ? ArrowUpRight : ArrowRight;
  return (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <Arrow
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-1"
          strokeWidth={2.25}
        />
      )}
    </>
  );
}

type ButtonProps = ButtonStyleProps & ContentProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant,
  size,
  fullWidth,
  arrow,
  icon,
  children,
  className,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, fullWidth }, className)} {...rest}>
      <ButtonContent arrow={arrow} icon={icon}>
        {children}
      </ButtonContent>
    </button>
  );
}

type ButtonLinkProps = ButtonStyleProps & ContentProps & Omit<LinkProps, 'children'>;

/** Internal navigation styled as a button. */
export function ButtonLink({ variant, size, fullWidth, arrow, icon, children, className, ...rest }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses({ variant, size, fullWidth }, className)} {...rest}>
      <ButtonContent arrow={arrow} icon={icon}>
        {children}
      </ButtonContent>
    </Link>
  );
}

type ButtonAnchorProps = ButtonStyleProps & ContentProps & AnchorHTMLAttributes<HTMLAnchorElement>;

/** External link (WhatsApp, phone, maps) styled as a button. Opens in a new tab for http(s) links. */
export function ButtonAnchor({
  variant,
  size,
  fullWidth,
  arrow,
  icon,
  children,
  className,
  href,
  ...rest
}: ButtonAnchorProps) {
  const external = href?.startsWith('http');
  return (
    <a
      href={href}
      className={buttonClasses({ variant, size, fullWidth }, className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      <ButtonContent arrow={arrow} icon={icon}>
        {children}
      </ButtonContent>
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
