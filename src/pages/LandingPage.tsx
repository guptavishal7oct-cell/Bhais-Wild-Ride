import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import ParallelogramButton from '../components/ParallelogramButton'

const features = [
  {
    title: 'HIGH-SPEED CHASE',
    description: 'Ride through neon-lit highways at breakneck speeds. Dodge traffic, outrun cops, and leave trails of fire behind your wheels.',
    icon: '🏎️',
  },
  {
    title: 'HERO UNLEASHED',
    description: 'Channel the energy of Bollywood superstars. Unleash devastating combo moves that light up the screen.',
    icon: '💥',
  },
  {
    title: 'LEGENDARY RIDES',
    description: 'Unlock aggressive sports cars and customize them with cinematic paint jobs. Each ride has unique handling.',
    icon: '⚡',
  },
  {
    title: 'BOSS BATTLES',
    description: 'Face off against rival drivers in intense showdowns. Defeat them to claim their legendary vehicles.',
    icon: '🏆',
  },
]

const galleryImages = [
  { src: '/images/bhai-s-wild-ride-final-edition.png', alt: 'Bhai\'s Wild Ride - Final Edition' },
  { src: '/images/gameplay-bhai-s-wild-ride-1.png', alt: 'Gameplay Screenshot 1' },
  { src: '/images/gameplay-bhai-s-wild-ride-2.png', alt: 'Gameplay Screenshot 2' },
  { src: '/images/bhai-s-wild-ride-full-screen-3d-pursuit.png', alt: '3D Pursuit Mode' },
]

const stats = [
  { value: '60', suffix: 'FPS', label: 'Smooth Gameplay' },
  { value: '12', suffix: '+', label: 'Unique Rides' },
  { value: '50', suffix: '+', label: 'Story Missions' },
  { value: '∞', suffix: '', label: 'Replay Value' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/a-desert-highway-at-night-under-a-full-moon-cinematic-lighting-long-exposure.png"
            alt="Desert Highway"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/80 via-surface/60 to-surface" />
        </div>

        {/* Lens Flare Effect */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] lens-flare pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 text-center px-edge-margin max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h1 className="font-display text-display-hero md:text-[140px] leading-none text-white mb-4 text-shadow-red">
              BHAI'S
            </h1>
            <h1 className="font-display text-display-hero md:text-[140px] leading-none text-gradient-gold mb-8 text-shadow-gold">
              WILD RIDE
            </h1>
          </motion.div>

          <motion.p
            className="font-body text-body-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            A Bollywood-fueled, high-octane chase game where speed meets style.
            Ride through the night, dodge danger, and become the legend.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <Link to="/play">
              <ParallelogramButton variant="primary" size="lg">
                START RIDE
              </ParallelogramButton>
            </Link>
            <ParallelogramButton variant="secondary" size="lg">
              WATCH TRAILER
            </ParallelogramButton>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-outline rounded-full flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-1.5 bg-primary-container rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-surface-container-low relative">
        <div className="absolute inset-0 bg-noise opacity-50" />
        <div className="relative max-w-7xl mx-auto px-edge-margin">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="font-display text-4xl md:text-5xl text-secondary-container text-shadow-gold">
                  {stat.value}
                  <span className="text-primary-container">{stat.suffix}</span>
                </div>
                <div className="font-label text-label-bold text-outline mt-2 uppercase tracking-widest">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="relative max-w-7xl mx-auto px-edge-margin">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-headline-lg md:text-6xl text-white mb-4 text-shadow-red">
              WHY YOU'LL LOVE IT
            </h2>
            <div className="w-24 h-1 bg-primary-container mx-auto clip-parallelogram" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="relative group"
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="bg-surface-container border-2 border-surface-container-high p-8 clip-chamfer transition-all duration-300 group-hover:border-primary-container group-hover:shadow-glow-red">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="font-display text-2xl text-white mb-3 uppercase tracking-wide">
                    {feature.title}
                  </h3>
                  <p className="font-body text-body-lg text-on-surface-variant leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-surface-container-low relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-30" />
        <div className="relative max-w-7xl mx-auto px-edge-margin">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-headline-lg md:text-6xl text-white mb-4 text-shadow-gold">
              SCREENSHOTS
            </h2>
            <div className="w-24 h-1 bg-secondary-container mx-auto clip-parallelogram" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {galleryImages.map((img, i) => (
              <motion.div
                key={img.src}
                className="relative overflow-hidden clip-chamfer group cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="font-label text-label-bold text-secondary-container uppercase tracking-widest">
                    {img.alt}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/a-sleek-aggressive-sports-car-with-a-driver-that-has-a-stylized-heroic-likeness.png"
            alt="Hero Car"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-surface" />
        </div>

        <div className="relative max-w-4xl mx-auto px-edge-margin text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-headline-lg md:text-6xl text-white mb-6 text-shadow-red">
              READY TO RIDE?
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant mb-10 max-w-2xl mx-auto">
              Join thousands of players already tearing up the streets.
              The road is calling — will you answer?
            </p>
            <Link to="/play">
              <ParallelogramButton variant="primary" size="lg">
                PLAY NOW
              </ParallelogramButton>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-surface-container-lowest border-t border-surface-container-high">
        <div className="max-w-7xl mx-auto px-edge-margin flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-primary-container clip-parallelogram flex items-center justify-center">
              <span className="font-display text-white text-xs">M</span>
            </div>
            <span className="font-display text-sm text-outline uppercase tracking-wider">
              Masala Mayhem
            </span>
          </div>
          <div className="font-label text-xs text-outline tracking-wider uppercase">
            © 2026 Masala Mayhem. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
