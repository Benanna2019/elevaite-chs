import { clsx } from 'clsx/lite'
import type { ComponentProps } from 'react'
import { Link as TSLink } from '@tanstack/react-router'

export function Link({
  href,
  className,
  ...props
}: {
  href: string
} & Omit<ComponentProps<'a'>, 'href'>) {
  return (
    <TSLink
      to={href}
      className={clsx('inline-flex items-center gap-2 text-sm/7 font-medium text-olive-950 dark:text-white', className)}
      {...props}
    />
  )
}
