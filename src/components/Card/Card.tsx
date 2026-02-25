import { HTMLAttributes } from 'react'
import styles from './Card.module.css'

export type CardVariant = 'elevated' | 'outlined' | 'filled'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export function Card({
  variant = 'elevated',
  padding = 'md',
  children,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={[
        styles.card,
        styles[variant],
        styles[`padding-${padding}`],
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </div>
  )
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}

export function CardHeader({ children, className, ...props }: CardHeaderProps) {
  return (
    <div className={[styles.header, className ?? ''].filter(Boolean).join(' ')} {...props}>
      {children}
    </div>
  )
}

export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {}

export function CardBody({ children, className, ...props }: CardBodyProps) {
  return (
    <div className={[styles.body, className ?? ''].filter(Boolean).join(' ')} {...props}>
      {children}
    </div>
  )
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}

export function CardFooter({ children, className, ...props }: CardFooterProps) {
  return (
    <div className={[styles.footer, className ?? ''].filter(Boolean).join(' ')} {...props}>
      {children}
    </div>
  )
}
