import { motion } from 'framer-motion'

interface HealthBarProps {
  current: number
  max: number
  label?: string
}

export default function HealthBar({ current, max, label = 'HP' }: HealthBarProps) {
  const percentage = (current / max) * 100
  const isLow = percentage < 30
  const isMid = percentage < 60

  return (
    <div className="flex items-center gap-3">
      <span className="font-label text-label-bold uppercase text-secondary-container tracking-widest">
        {label}
      </span>
      <div className="relative flex-1 h-6 border-2 border-primary-container bg-surface-container-highest overflow-hidden clip-parallelogram-subtle">
        <motion.div
          className={`absolute inset-y-0 left-0 ${
            isLow
              ? 'bg-gradient-to-r from-red-700 to-red-500 animate-pulse-red'
              : isMid
              ? 'bg-gradient-to-r from-red-600 to-primary-container'
              : 'bg-gradient-to-r from-primary-container to-red-400'
          }`}
          initial={{ width: '100%' }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
        {/* Segment markers */}
        <div className="absolute inset-0 flex">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="flex-1 border-r border-surface/30 last:border-r-0"
            />
          ))}
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-label text-xs font-bold text-white drop-shadow-lg">
            {current}/{max}
          </span>
        </div>
      </div>
    </div>
  )
}
