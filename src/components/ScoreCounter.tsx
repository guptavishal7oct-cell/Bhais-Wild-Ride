import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

interface ScoreCounterProps {
  value: number
  label?: string
}

export default function ScoreCounter({ value, label = 'SCORE' }: ScoreCounterProps) {
  const [displayValue, setDisplayValue] = useState(value)

  useEffect(() => {
    if (displayValue !== value) {
      const timer = setTimeout(() => setDisplayValue(value), 50)
      return () => clearTimeout(timer)
    }
  }, [value, displayValue])

  return (
    <div className="flex flex-col items-center">
      <span className="font-label text-label-bold uppercase text-secondary-container tracking-widest mb-1">
        {label}
      </span>
      <AnimatePresence mode="popLayout">
        <motion.div
          key={displayValue}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="font-display text-4xl md:text-5xl text-secondary-container text-shadow-gold"
        >
          {displayValue.toLocaleString()}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
