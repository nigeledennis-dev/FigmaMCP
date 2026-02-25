import { ElementType, HTMLAttributes } from 'react'
import styles from './Typography.module.css'

// ============================================
// HEADING
// ============================================

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
export type HeadingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel
  size?: HeadingSize
  color?: 'primary' | 'secondary' | 'tertiary' | 'inverse'
}

export function Heading({
  as: Tag = 'h2',
  size,
  color = 'primary',
  children,
  className,
  ...props
}: HeadingProps) {
  const defaultSizes: Record<HeadingLevel, HeadingSize> = {
    h1: '4xl',
    h2: '3xl',
    h3: '2xl',
    h4: 'xl',
    h5: 'lg',
    h6: 'md',
  }

  const resolvedSize = size ?? defaultSizes[Tag]

  return (
    <Tag
      className={[
        styles.heading,
        styles[`size-${resolvedSize}`],
        styles[`color-${color}`],
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </Tag>
  )
}

// ============================================
// TEXT
// ============================================

export type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold'

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  size?: TextSize
  weight?: TextWeight
  color?: 'primary' | 'secondary' | 'tertiary' | 'disabled' | 'inverse'
  truncate?: boolean
}

export function Text({
  as: Tag = 'p',
  size = 'md',
  weight = 'regular',
  color = 'primary',
  truncate = false,
  children,
  className,
  ...props
}: TextProps) {
  return (
    <Tag
      className={[
        styles.text,
        styles[`size-${size}`],
        styles[`weight-${weight}`],
        styles[`color-${color}`],
        truncate ? styles.truncate : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </Tag>
  )
}

// ============================================
// LABEL
// ============================================

export interface LabelProps extends HTMLAttributes<HTMLLabelElement> {
  htmlFor?: string
  required?: boolean
}

export function Label({ htmlFor, required, children, className, ...props }: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={[styles.label, className ?? ''].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
      {required && <span className={styles.required} aria-hidden="true"> *</span>}
    </label>
  )
}
