import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Bird {
  id: number
  delay: number
  duration: number
  yStart: number
  yMid: number
  yEnd: number
  size: number
  direction: 1 | -1
}

const FlyingBirds = () => {
  const [birds, setBirds] = useState<Bird[]>([])

  useEffect(() => {
    const birdData: Bird[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      delay: Math.random() * 15,
      duration: 20 + Math.random() * 15,
      yStart: 10 + Math.random() * 30,
      yMid: 20 + Math.random() * 40,
      yEnd: 15 + Math.random() * 35,
      size: 0.6 + Math.random() * 0.8,
      direction: Math.random() > 0.5 ? 1 : -1,
    }))
    setBirds(birdData)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {birds.map((bird) => (
        <motion.div
          key={bird.id}
          initial={{
            x: bird.direction === 1 ? '-10%' : '110%',
            y: `${bird.yStart}%`,
          }}
          animate={{
            x: bird.direction === 1 ? '110%' : '-10%',
            y: [`${bird.yStart}%`, `${bird.yMid}%`, `${bird.yEnd}%`],
          }}
          transition={{
            duration: bird.duration,
            delay: bird.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute"
          style={{
            transform: `scale(${bird.size}) ${bird.direction === -1 ? 'scaleX(-1)' : ''}`,
          }}
        >
          {/* Detailed Bird SVG with Wing Animation */}
          <svg
            width="60"
            height="40"
            viewBox="0 0 60 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-sage-700 opacity-20"
          >
            {/* Bird Body */}
            <ellipse cx="30" cy="20" rx="8" ry="4" fill="currentColor" opacity="0.8" />
            
            {/* Left Wing */}
            <motion.path
              d="M30,20 Q15,10 5,15"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              animate={{
                d: [
                  'M30,20 Q15,10 5,15',
                  'M30,20 Q15,25 5,28',
                  'M30,20 Q15,10 5,15',
                ],
              }}
              transition={{
                duration: 0.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            
            {/* Right Wing */}
            <motion.path
              d="M30,20 Q45,10 55,15"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              animate={{
                d: [
                  'M30,20 Q45,10 55,15',
                  'M30,20 Q45,25 55,28',
                  'M30,20 Q45,10 55,15',
                ],
              }}
              transition={{
                duration: 0.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            
            {/* Tail */}
            <path
              d="M22,20 L18,22 L22,21"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.6"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}

export default FlyingBirds
