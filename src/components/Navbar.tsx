import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-md border-b border-surface-container-high"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-edge-margin flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary-container clip-parallelogram flex items-center justify-center">
            <span className="font-display text-white text-sm">M</span>
          </div>
          <span className="font-display text-xl text-on-surface tracking-wider uppercase">
            Masala Mayhem
          </span>
        </Link>
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="font-label text-sm text-outline hover:text-on-surface transition-colors uppercase tracking-wider"
          >
            Home
          </Link>
          <Link
            to="/play"
            className="font-label text-sm text-primary-container hover:text-primary transition-colors uppercase tracking-wider"
          >
            Play Demo
          </Link>
        </div>
      </div>
    </motion.nav>
  )
}
