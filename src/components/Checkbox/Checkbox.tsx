import { InputHTMLAttributes, forwardRef } from 'react'
import styles from './Checkbox.module.css'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string
  helperText?: string
  indeterminate?: boolean
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, helperText, indeterminate, className, disabled, id, ...props }, ref) => {
    const checkboxId = id ?? `checkbox-${Math.random().toString(36).slice(2)}`

    return (
      <div className={[styles.wrapper, disabled ? styles.disabled : '', className ?? ''].filter(Boolean).join(' ')}>
        <div className={styles.row}>
          <span className={styles.control}>
            <input
              ref={ref}
              type="checkbox"
              id={checkboxId}
              className={styles.input}
              disabled={disabled}
              {...props}
            />
            <span className={styles.box} aria-hidden="true">
              {indeterminate ? (
                <svg width="10" height="2" viewBox="0 0 10 2" fill="none">
                  <path d="M1 1H9" stroke="white" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path
                    d="M1 4L3.5 6.5L9 1"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
          </span>

          {label && (
            <label htmlFor={checkboxId} className={styles.label}>
              {label}
            </label>
          )}
        </div>

        {helperText && <p className={styles.helperText}>{helperText}</p>}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'
