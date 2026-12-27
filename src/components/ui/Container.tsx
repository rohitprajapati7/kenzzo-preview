import type { ElementType, HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  size?: 'default' | 'wide' | 'narrow';
}

const sizes = {
  narrow: 'max-w-3xl',
  default: 'max-w-[1320px]',
  wide: 'max-w-[1600px]',
};

export function Container({ as: Tag = 'div', size = 'default', className, ...rest }: ContainerProps) {
  return <Tag className={cn('mx-auto w-full px-5 sm:px-8 lg:px-12', sizes[size], className)} {...rest} />;
}
