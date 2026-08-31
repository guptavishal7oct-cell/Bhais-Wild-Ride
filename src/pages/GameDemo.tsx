import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import HealthBar from '../components/HealthBar'
import ScoreCounter from '../components/ScoreCounter'
import ComboBadge from '../components/ComboBadge'
import ParallelogramButton from '../components/ParallelogramButton'
import InputField from '../components/InputField'

export default function GameDemo() {
  const [score, setScore] = useState(0)
  const [health, setHealth] = useState(100)
  const [combo, setCombo] = useState(0)
  const [streak, setStreak] = useState(0)
  const [multiplier, setMultiplier] = useState(1)
  const [playerName, setPlayerName] = useState('')
  const [showGameOver, setShowGameOver] = useState(false)
  const [hitEffect, setHitEffect] = useState(false)

  const handleHit = useCallback(() => {
    if (health <= 0) return

    const damage = Math.floor(Math.random() * 15) + 5
    const newHealth = Math.max(0, health - damage)
    setHealth(newHealth)
    setHitEffect(true)
    setTimeout(() => setHitEffect(false), 300)

    if (newHealth <= 0) {
      setShowGameOver(true)
    }
  }, [health])

  const handleScore = useCallback(() => {
    const points = 100 * multiplier
    setScore(prev => prev + points)
    setCombo(prev => prev + 1)

    if (combo > 0 && combo % 5 === 4) {
      setStreak(prev => prev + 1)
      setMultiplier(prev => Math.min(prev + 1, 5))
    }
  }, [combo, multiplier])

  const handleHeal = useCallback(() => {
    setHealth(prev => Math.min(100, prev + 20))
  }, [])

  const handleReset = useCallback(() => {
    setScore(0)
    setHealth(100)
    setCombo(0)
    setStreak(0)
    setMultiplier(1)
    setShowGameOver(false)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        handleScore()
      } else if (e.code === 'KeyH') {
        handleHeal()
      } else if (e.code === 'KeyR' && showGameOver) {
        handleReset()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleScore, handleHeal, showGameOver, handleReset])

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      {/* Hit Flash Effect */}
      <AnimatePresence>
        {hitEffect && (
          <motion.div
            className="fixed inset-0 z-50 bg-red-500/20 pointer-events-none"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>

      {/* Game Over Overlay */}
      <AnimatePresence>
        {showGameOver && (
          <motion.div
            className="fixed inset-0 z-40 bg-surface/95 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            >
              <h2 className="font-display text-6xl md:text-8xl text-primary-container text-shadow-red mb-6">
                GAME OVER
              </h2>
              <div className="mb-8">
                <p className="font-label text-label-bold text-secondary-container uppercase tracking-widest mb-2">
                  FINAL SCORE
                </p>
                <p className="font-display text-5xl text-secondary-container text-shadow-gold">
                  {score.toLocaleString()}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <ParallelogramButton variant="primary" size="lg" onClick={handleReset}>
                  PLAY AGAIN
                </ParallelogramButton>
                <Link to="/">
                  <ParallelogramButton variant="ghost" size="lg">
                    MAIN MENU
                  </ParallelogramButton>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Game Area */}
      <div className="pt-20 min-h-screen flex flex-col">
        {/* HUD Top Bar */}
        <div className="bg-surface-container-low border-b border-surface-container-high">
          <div className="max-w-7xl mx-auto px-edge-margin py-4">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex-1 min-w-[200px]">
                <HealthBar current={health} max={100} />
              </div>
              <div className="flex items-center gap-6">
                <ScoreCounter value={score} />
                <div className="flex items-center gap-4">
                  <ComboBadge value={combo} type="combo" />
                  {streak > 0 && <ComboBadge value={streak} type="streak" />}
                  {multiplier > 1 && <ComboBadge value={multiplier} type="multiplier" />}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Game Canvas */}
        <div className="flex-1 relative overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0">
            <img
              src="/images/bhai-s-wild-ride-the-void-edition.png"
              alt="Game Background"
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-transparent to-surface/90" />
          </div>

          {/* Center Action Area */}
          <div className="relative z-10 flex flex-col items-center justify-center min-h-[60vh] px-edge-margin">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-display text-headline-lg md:text-5xl text-white mb-4 text-shadow-red uppercase">
                {playerName ? `${playerName}'s Ride` : 'Demo Mode'}
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant max-w-lg mx-auto">
                Press <span className="text-secondary-container font-bold">SPACE</span> to score points.
                Press <span className="text-primary-container font-bold">H</span> to heal.
                Get hit by obstacles or click the danger button!
              </p>
            </motion.div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
              <ParallelogramButton
                variant="primary"
                size="lg"
                onClick={handleScore}
              >
                SCORE +{100 * multiplier}
              </ParallelogramButton>

              <ParallelogramButton
                variant="secondary"
                size="lg"
                onClick={handleHeal}
                disabled={health >= 100}
              >
                HEAL +20
              </ParallelogramButton>

              <ParallelogramButton
                variant="ghost"
                size="lg"
                onClick={handleHit}
                disabled={health <= 0}
                className="border-primary-container hover:border-red-500 hover:text-red-400"
              >
                ⚠️ DANGER
              </ParallelogramButton>
            </div>

            {/* Player Name Input */}
            <div className="w-full max-w-sm">
              <InputField
                label="Player Name"
                placeholder="Enter your name..."
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Bottom Info Bar */}
        <div className="bg-surface-container-lowest border-t border-surface-container-high py-3">
          <div className="max-w-7xl mx-auto px-edge-margin flex items-center justify-between">
            <div className="font-label text-xs text-outline uppercase tracking-widest">
              MASALA MAYHEM — DEMO BUILD v0.1
            </div>
            <div className="flex items-center gap-4">
              <span className="font-label text-xs text-outline">
                MULTIPLIER: <span className="text-secondary-container">x{multiplier}</span>
              </span>
              <span className="font-label text-xs text-outline">
                STREAK: <span className="text-primary-container">{streak}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
