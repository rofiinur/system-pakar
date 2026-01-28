'use client'

import styles from './Button.module.css'

export default function Button({ 
  children, 
  variant = 'primary', 
  onClick, 
  disabled = false,
  type = 'button',
  className = ''
}) {
  const variantClass = {
    primary: styles.btnPrimary,
    secondary: styles.btnSecondary,
    success: styles.btnSuccess,
    warning: styles.btnWarning,
    danger: styles.btnDanger
  }[variant]

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${styles.btn} ${variantClass} ${className}`}
    >
      {children}
    </button>
  )
}