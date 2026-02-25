import { HTMLAttributes } from 'react'
import styles from './Badge.module.css'

export type BadgeVariant = 'solid' | 'subtle' | 'outline'
export type BadgeColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'neutral'
export type BadgeSize = 'sm' | 'md' | 'lg'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  color?: BadgeColor
  size?: BadgeSize
  dot?: boolean
}

export function Badge({
  variant = 'subtle',
  color = 'primary',
  size = 'md',
  dot = false,
  children,
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        styles.badge,
        styles[variant],
        styles[color],
        styles[size],
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  )
}
