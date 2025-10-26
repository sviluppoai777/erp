import React from 'react'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'
  size?: 'sm' | 'md'
  className?: string
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'secondary', 
  size = 'md',
  className = '' 
}) => {
  const variantClasses = {
    primary: 'badge--primary',
    secondary: 'badge--secondary',
    success: 'badge--success',
    warning: 'badge--warning',
    danger: 'badge--danger',
    info: 'badge--info',
  }
  
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : ''
  
  return (
    <span className={`badge ${variantClasses[variant]} ${sizeClass} ${className}`}>
      {children}
    </span>
  )
}


