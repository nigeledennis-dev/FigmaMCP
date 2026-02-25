import { InputHTMLAttributes, forwardRef } from 'react'
import styles from './Toggle.module.css'

export type ToggleSize = 'sm' | 'md'

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  size?: ToggleSize
  label?: string
  helperText?: string
}

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ size = 'md', label, helperText, disabled, id, className, ...props }, ref) => {
    const toggleId = id ?? `toggle-${Math.random().toString(36).slice(2)}`

    return (
      <div className={[styles.wrapper, disabled ? styles.disabled : '', className ?? ''].filter(Boolean).join(' ')}>
        <div className={styles.row}>
          <label className={[styles.toggle, styles[size]].join(' ')} htmlFor={toggleId}>
            <input
              ref={ref}
              type="checkbox"
              role="switch"
              id={toggleId}
              className={styles.input}
              disabled={disabled}
              {...props}
            />
            <span className={styles.track}>
              <span className={styles.thumb} />
            </span>
          </label>

          {label && (
            <label htmlFor={toggleId} className={styles.label}>
              {label}
            </label>
          )}
        </div>

        {helperText && <p className={styles.helperText}>{helperText}</p>}
      </div>
    )
  }
)

Toggle.displayName = 'Toggle'
