import React from 'react'

interface AvatarProps {
  /** Nome per generare iniziali */
  name?: string
  /** URL immagine avatar */
  src?: string
  /** Iniziali custom (opzionale, altrimenti generate da name) */
  initials?: string
  /** Colore background (se non presente usa colore consistente basato su name) */
  color?: string
  /** Dimensione avatar */
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  /** Classe CSS aggiuntiva */
  className?: string
}

// Funzione per generare iniziali dal nome
const getInitials = (name: string): string => {
  if (!name) return '??'
  
  const words = name.trim().split(/\s+/)
  if (words.length === 1) {
    return words[0].substring(0, 2).toUpperCase()
  }
  
  return (words[0][0] + words[words.length - 1][0]).toUpperCase()
}

// Funzione per generare colore consistente basato sul nome
const getColorFromName = (name: string): string => {
  if (!name) return '#6B7280' // gray-500
  
  const colors = [
    '#EF4444', // red-500
    '#F59E0B', // orange-500
    '#10B981', // green-500
    '#3B82F6', // blue-500
    '#6366F1', // indigo-500
    '#8B5CF6', // purple-500
    '#EC4899', // pink-500
    '#14B8A6', // teal-500
  ]
  
  // Hash semplice per generare indice consistente
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  
  const index = Math.abs(hash) % colors.length
  return colors[index]
}

// Map dimensioni
const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-20 h-20 text-2xl',
  '2xl': 'w-24 h-24 text-3xl',
}

export const Avatar: React.FC<AvatarProps> = ({
  name = '',
  src,
  initials,
  color,
  size = 'md',
  className = '',
}) => {
  const displayInitials = initials || getInitials(name)
  const bgColor = color || getColorFromName(name)
  const sizeClass = sizeClasses[size]
  
  if (src) {
    return (
      <div
        className={`${sizeClass} rounded-full overflow-hidden flex-shrink-0 ${className}`}
      >
        <img
          src={src}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>
    )
  }
  
  return (
    <div
      className={`${sizeClass} rounded-full flex items-center justify-center font-bold text-white flex-shrink-0 ${className}`}
      style={{ backgroundColor: bgColor }}
    >
      {displayInitials}
    </div>
  )
}


