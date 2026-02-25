import { HTMLAttributes } from 'react'
import styles from './Avatar.module.css'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type AvatarShape = 'circle' | 'square'

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  size?: AvatarSize
  shape?: AvatarShape
  src?: string
  alt?: string
  name?: string
  online?: boolean
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase()
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
}

const colorClasses = [
  'avatarBlue',
  'avatarPurple',
  'avatarGreen',
  'avatarOrange',
  'avatarRed',
  'avatarTeal',
]

function getColorIndex(name: string): number {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return Math.abs(hash) % colorClasses.length
}

export function Avatar({
  size = 'md',
  shape = 'circle',
  src,
  alt,
  name,
  online,
  className,
  ...props
}: AvatarProps) {
  const colorClass = name ? colorClasses[getColorIndex(name)] : colorClasses[0]

  return (
    <span
      className={[
        styles.avatar,
        styles[size],
        styles[shape],
        !src && name ? styles[colorClass] : '',
        !src && !name ? styles.placeholder : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={alt ?? name}
      role="img"
      {...props}
    >
      {src ? (
        <img src={src} alt={alt ?? name ?? ''} className={styles.image} />
      ) : name ? (
        <span className={styles.initials} aria-hidden="true">
          {getInitials(name)}
        </span>
      ) : (
        <svg className={styles.placeholder} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z"
            fill="currentColor"
          />
        </svg>
      )}

      {online !== undefined && (
        <span
          className={[styles.statusDot, online ? styles.online : styles.offline]
            .filter(Boolean)
            .join(' ')}
          aria-label={online ? 'Online' : 'Offline'}
        />
      )}
    </span>
  )
}

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  max?: number
  children: React.ReactNode
}

export function AvatarGroup({ max = 3, children, className, ...props }: AvatarGroupProps) {
  const childArray = Array.isArray(children) ? children : [children]
  const visible = childArray.slice(0, max)
  const overflow = childArray.length - max

  return (
    <div className={[styles.group, className ?? ''].filter(Boolean).join(' ')} {...props}>
      {visible}
      {overflow > 0 && (
        <span className={[styles.avatar, styles.md, styles.circle, styles.overflow].join(' ')}>
          <span className={styles.initials}>+{overflow}</span>
        </span>
      )}
    </div>
  )
}
