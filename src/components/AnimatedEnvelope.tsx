import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface AnimatedEnvelopeProps {
  onOpen: () => void
  onReplay?: () => void
}

const AnimatedEnvelope = ({ onOpen }: AnimatedEnvelopeProps) => {
  const [isOpening, setIsOpening] = useState(false)
  const [sealBroken, setSealBroken] = useState(false)
  const [showParticles, setShowParticles] = useState(false)

  const handleOpen = () => {
    setIsOpening(true)
    setSealBroken(true)
    
    // Trigger particle burst
    setTimeout(() => {
      setShowParticles(true)
    }, 800)
    
    // Complete opening sequence
    setTimeout(() => {
      onOpen()
    }, 2500)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        scale: 1.2,
        transition: { duration: 1.5, ease: 'easeInOut' }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #2b312c 0%, #3c483d 25%, #4a594c 50%, #5f7261 75%, #7d8f7d 100%)',
      }}
    >
      {/* Animated Lotus Background Watermark */}
      <svg
        className="absolute inset-0 w-full h-full opacity-5"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        <motion.g
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <path
            d="M500,300 Q550,350 500,400 Q450,350 500,300 M500,400 Q550,450 500,500 Q450,450 500,400 M500,500 Q550,550 500,600 Q450,550 500,500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-gold-500"
          />
        </motion.g>
      </svg>

      {/* Golden Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-gold-500/40 rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 100,
          }}
          animate={{
            y: -100,
            x: Math.random() * window.innerWidth,
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'linear',
          }}
        />
      ))}

      {/* Burst Particles - Exploding Confetti */}
      <AnimatePresence>
        {showParticles && [...Array(50)].map((_, i) => {
          const angle = (i * 360) / 50
          const radius = 150 + Math.random() * 400
          const rad = (angle * Math.PI) / 180
          const targetX = Math.cos(rad) * radius
          const targetY = Math.sin(rad) * radius
          const colors = ['#D4AF37', '#F5E6D3', '#B8941F', '#FFD700', '#FFA500']
          const color = colors[Math.floor(Math.random() * colors.length)]
          
          return (
            <motion.div
              key={`burst-${i}`}
              className="absolute rounded-full"
              style={{
                width: `${4 + Math.random() * 8}px`,
                height: `${4 + Math.random() * 8}px`,
                backgroundColor: color,
                left: '50%',
                top: '50%',
              }}
              initial={{
                x: 0,
                y: 0,
                scale: 0,
                opacity: 1,
              }}
              animate={{
                x: targetX,
                y: targetY,
                scale: [0, 1, 0.5],
                opacity: [1, 1, 0],
                rotate: Math.random() * 720,
              }}
              exit={{
                opacity: 0,
              }}
              transition={{
                duration: 1.5 + Math.random() * 0.5,
                ease: 'easeOut',
              }}
            />
          )
        })}
      </AnimatePresence>

      <div className="relative z-10 flex flex-col items-center px-4">
        {/* Luxurious Envelope */}
        <motion.div
          initial={{ scale: 0.8, y: 100, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="relative"
          style={{ perspective: '1000px' }}
        >
          {/* Atmospheric Glow */}
          <motion.div
            className="absolute -inset-20 blur-3xl opacity-50"
            animate={isOpening ? {
              scale: [1, 3, 5],
              opacity: [0.5, 1, 0],
            } : {
              background: [
                'radial-gradient(circle, rgba(212,175,55,0.3) 0%, transparent 70%)',
                'radial-gradient(circle, rgba(212,175,55,0.5) 0%, transparent 70%)',
                'radial-gradient(circle, rgba(212,175,55,0.3) 0%, transparent 70%)',
              ],
            }}
            transition={isOpening ? {
              duration: 2,
              ease: 'easeOut',
            } : {
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              background: 'radial-gradient(circle, rgba(212,175,55,0.5) 0%, transparent 70%)',
            }}
          />

          {/* Envelope Body */}
          <motion.div
            className="relative bg-gradient-to-br from-ivory-50 via-ivory-100 to-ivory-200 shadow-2xl"
            style={{
              width: 'min(90vw, 500px)',
              height: 'min(60vw, 350px)',
              transformStyle: 'preserve-3d',
            }}
            animate={isOpening ? {
              scale: [1, 2, 5],
              rotate: [0, 10, 30],
              opacity: [1, 0.8, 0],
            } : {
              y: [0, -10, 0],
            }}
            transition={isOpening ? {
              duration: 2,
              ease: [0.6, 0.01, 0.05, 0.9],
              times: [0, 0.5, 1],
            } : {
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {/* Ornamental Borders */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 500 350"
            >
              {/* Corner Decorations */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                {/* Top Left */}
                <path
                  d="M 20,20 L 60,20 M 20,20 L 20,60 M 20,20 L 40,40"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
                {/* Top Right */}
                <path
                  d="M 480,20 L 440,20 M 480,20 L 480,60 M 480,20 L 460,40"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
                {/* Bottom Left */}
                <path
                  d="M 20,330 L 60,330 M 20,330 L 20,290 M 20,330 L 40,310"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
                {/* Bottom Right */}
                <path
                  d="M 480,330 L 440,330 M 480,330 L 480,290 M 480,330 L 460,310"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />

                {/* Ornamental Pattern */}
                <circle cx="250" cy="30" r="3" fill="#D4AF37" opacity="0.6" />
                <circle cx="250" cy="320" r="3" fill="#D4AF37" opacity="0.6" />
              </motion.g>
            </svg>

            {/* Envelope Flap */}
            <motion.div
              className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-br from-ivory-100 to-ivory-200 origin-top shadow-lg"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                transformStyle: 'preserve-3d',
              }}
              animate={isOpening ? {
                rotateX: [0, -180],
                scaleY: [1, 0.8],
              } : {}}
              transition={{
                duration: 1.5,
                ease: [0.6, 0.05, 0.01, 0.9],
              }}
            >
              <div className="absolute inset-0 border-2 border-gold-500/20" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} />
            </motion.div>

            {/* Wax Seal */}
            <AnimatePresence>
              {!sealBroken && (
                <motion.div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                  exit={{
                    scale: [1, 1.3, 0],
                    rotate: [0, 180],
                    opacity: [1, 0.5, 0],
                  }}
                  transition={{ duration: 0.8 }}
                >
                  <motion.div
                    className="relative"
                    animate={{
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <svg width="80" height="80" viewBox="0 0 80 80">
                      <defs>
                        <radialGradient id="waxGradient">
                          <stop offset="0%" stopColor="#D4AF37" />
                          <stop offset="50%" stopColor="#B8941F" />
                          <stop offset="100%" stopColor="#8B6914" />
                        </radialGradient>
                      </defs>
                      <circle cx="40" cy="40" r="35" fill="url(#waxGradient)" opacity="0.95" />
                      <circle cx="40" cy="40" r="35" fill="none" stroke="#8B6914" strokeWidth="2" />
                      
                      {/* Home Icon */}
                      <g transform="translate(40, 40)">
                        {/* Roof */}
                        <path
                          d="M -15,-5 L 0,-18 L 15,-5"
                          fill="none"
                          stroke="#2b312c"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {/* House Body */}
                        <rect
                          x="-12"
                          y="-5"
                          width="24"
                          height="18"
                          fill="none"
                          stroke="#2b312c"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {/* Door */}
                        <rect
                          x="-5"
                          y="3"
                          width="10"
                          height="10"
                          fill="#2b312c"
                        />
                        {/* Welcome dot above door */}
                        <circle
                          cx="0"
                          cy="-2"
                          r="1.5"
                          fill="#2b312c"
                        />
                      </g>
                    </svg>
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      animate={{
                        boxShadow: [
                          '0 0 20px rgba(212,175,55,0.5)',
                          '0 0 40px rgba(212,175,55,0.8)',
                          '0 0 20px rgba(212,175,55,0.5)',
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Inner Content */}
            <div className="relative h-full flex flex-col items-center justify-center p-8">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="text-4xl md:text-6xl font-serif font-bold mb-4 text-center"
                style={{
                  background: 'linear-gradient(135deg, #5f7261 0%, #3c483d 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                You're Invited
              </motion.h1>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="w-32 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent mb-8"
              />

              {!isOpening && (
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5, duration: 0.8 }}
                  whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(212,175,55,0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleOpen}
                  className="relative px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-gradient-to-r from-gold-500 via-gold-600 to-gold-500 text-white font-serif font-semibold text-base sm:text-lg rounded-full shadow-xl overflow-hidden group"
                >
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  />
                  <span className="relative">Tap to Open Your Invitation</span>
                </motion.button>
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Animated Instruction */}
        {!isOpening && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ delay: 2, duration: 2, repeat: Infinity }}
            className="mt-12 text-ivory-100 text-center text-sm md:text-base italic font-light tracking-wide"
          >
            "A moment of joy awaits"
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}

export default AnimatedEnvelope
