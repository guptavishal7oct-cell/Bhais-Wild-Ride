import { motion, type HTMLMotionProps } from 'framer-motion'
import { useState } from 'react'

interface ParallelogramButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export default function ParallelogramButton({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}: ParallelogramButtonProps) {
  const [isHovered, setIsHovered] = useState(false)

  const baseClasses = 'font-display uppercase tracking-wider text-center transition-all duration-200 border-thick'
  
  const variantClasses = {
    primary: 'bg-primary-container text-white border-primary-container hover:bg-primary hover:border-primary',
    secondary: 'bg-transparent text-secondary-container border-secondary-container hover:bg-secondary-container hover:text-on-secondary-container',
    ghost: 'bg-transparent text-primary border-transparent hover:bg-surface-container-high hover:border-primary',
  }

  const sizeClasses = {
    sm: 'px-6 py-2 text-sm',
    md: 'px-10 py-3 text-base',
    lg: 'px-14 py-4 text-lg',
  }

  return (
    <motion.button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} clip-parallelogram ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={isHovered ? { x: [0, -3, 3, -2, 2, 0] } : {}}
      transition={{ duration: 0.4 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      {...props}
    >
      {children}
    </motion.button>
  )
}
