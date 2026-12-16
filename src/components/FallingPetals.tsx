import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Petal {
  id: number
  left: number
  delay: number
  duration: number
  size: number
  rotation: number
  swayDistance: number
}

const FallingPetals = () => {
  const [petals, setPetals] = useState<Petal[]>([])

  useEffect(() => {
    const petalData: Petal[] = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 12 + Math.random() * 8,
      size: 6 + Math.random() * 10,
      rotation: Math.random() * 360,
      swayDistance: 20 + Math.random() * 60,
    }))
    setPetals(petalData)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{
            y: -50,
            x: `${petal.left}vw`,
            opacity: 0,
            rotate: petal.rotation,
          }}
          animate={{
            y: '110vh',
            x: [
              `${petal.left}vw`,
              `${petal.left + petal.swayDistance * 0.3}vw`,
              `${petal.left - petal.swayDistance * 0.2}vw`,
              `${petal.left + petal.swayDistance * 0.4}vw`,
              `${petal.left}vw`,
            ],
            opacity: [0, 0.7, 0.7, 0.5, 0],
            rotate: [petal.rotation, petal.rotation + 720, petal.rotation + 1080],
            rotateX: [0, 180, 360],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute"
          style={{
            width: `${petal.size}px`,
            height: `${petal.size * 1.4}px`,
          }}
        >
          {/* Detailed Flower Petal SVG */}
          <svg
            viewBox="0 0 20 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <defs>
              <radialGradient id={`petalGrad${petal.id}`}>
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#E8C76F" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.5" />
              </radialGradient>
            </defs>
            <ellipse
              cx="10"
              cy="14"
              rx="6"
              ry="12"
              fill={`url(#petalGrad${petal.id})`}
              className="drop-shadow-sm"
            />
            <ellipse
              cx="10"
              cy="14"
              rx="4"
              ry="10"
              fill="#F5E6D3"
              opacity="0.3"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}

export default FallingPetals
