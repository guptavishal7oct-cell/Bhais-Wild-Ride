import { motion } from 'framer-motion'

interface ComboBadgeProps {
  value: number
  type?: 'combo' | 'streak' | 'multiplier'
  animate?: boolean
}

export default function ComboBadge({ value, type = 'combo', animate = true }: ComboBadgeProps) {
  const labels = {
    combo: 'COMBO',
    streak: 'STREAK',
    multiplier: 'x',
  }

  return (
    <motion.div
      className="relative flex items-center justify-center"
      initial={animate ? { scale: 0, rotate: -180 } : false}
      animate={animate ? { scale: 1, rotate: 0 } : {}}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
    >
      {/* Hexagonal badge */}
      <div className="relative w-20 h-20 flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full"
          fill="none"
        >
          <polygon
            points="50,2 95,25 95,75 50,98 5,75 5,25"
            fill="rgba(255, 219, 60, 0.15)"
            stroke="#ffdb3c"
            strokeWidth="3"
          />
        </svg>
        <div className="relative z-10 flex flex-col items-center">
          {type === 'multiplier' && (
            <span className="font-label text-xs text-secondary-container font-bold">
              {labels[type]}
            </span>
          )}
          <span className="font-display text-2xl text-secondary-container">
            {value}
          </span>
          {type !== 'multiplier' && (
            <span className="font-label text-[8px] text-secondary-container uppercase tracking-widest">
              {labels[type]}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}
