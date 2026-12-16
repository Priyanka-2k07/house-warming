import { motion } from 'framer-motion'

const TraditionalWatermarks = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden opacity-5">
      {/* Lotus Pattern - Top Left */}
      <motion.svg
        className="absolute -top-20 -left-20 w-96 h-96 text-gold-600"
        viewBox="0 0 200 200"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 80,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {/* Lotus Petals */}
        {[...Array(8)].map((_, i) => {
          const angle = (i * 360) / 8
          return (
            <g key={i} transform={`rotate(${angle} 100 100)`}>
              <ellipse
                cx="100"
                cy="60"
                rx="15"
                ry="40"
                fill="currentColor"
                opacity="0.3"
              />
            </g>
          )
        })}
        {/* Center Circle */}
        <circle cx="100" cy="100" r="20" fill="currentColor" opacity="0.5" />
      </motion.svg>

      {/* Mandala - Top Right */}
      <motion.svg
        className="absolute -top-32 -right-32 w-[500px] h-[500px] text-sage-700"
        viewBox="0 0 200 200"
        animate={{
          rotate: [0, -360],
        }}
        transition={{
          duration: 100,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {/* Concentric circles */}
        {[40, 60, 80, 100].map((r, i) => (
          <circle
            key={i}
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.3"
          />
        ))}
        {/* Radial patterns */}
        {[...Array(12)].map((_, i) => {
          const angle = (i * 360) / 12
          return (
            <line
              key={i}
              x1="100"
              y1="100"
              x2="100"
              y2="20"
              stroke="currentColor"
              strokeWidth="0.5"
              opacity="0.3"
              transform={`rotate(${angle} 100 100)`}
            />
          )
        })}
      </motion.svg>

      {/* Floral Ornament - Bottom Left */}
      <motion.svg
        className="absolute -bottom-24 -left-24 w-80 h-80 text-gold-500"
        viewBox="0 0 200 200"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Decorative swirls */}
        <path
          d="M100,50 Q120,70 100,90 Q80,70 100,50"
          fill="currentColor"
          opacity="0.4"
        />
        <path
          d="M100,110 Q120,130 100,150 Q80,130 100,110"
          fill="currentColor"
          opacity="0.4"
        />
        {/* Center flourish */}
        <circle cx="100" cy="100" r="8" fill="currentColor" opacity="0.5" />
      </motion.svg>

      {/* Paisley Pattern - Bottom Right */}
      <motion.svg
        className="absolute -bottom-16 -right-16 w-64 h-64 text-sage-600"
        viewBox="0 0 100 100"
        animate={{
          rotate: [0, 20, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 50,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <path
          d="M50,10 Q80,30 70,60 Q60,90 40,85 Q20,80 25,60 Q30,40 50,10"
          fill="currentColor"
          opacity="0.4"
        />
        <circle cx="50" cy="40" r="5" fill="currentColor" opacity="0.6" />
      </motion.svg>

      {/* Floating Geometric Pattern - Center */}
      <motion.svg
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] text-gold-400"
        viewBox="0 0 200 200"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 120,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {/* Diamond lattice */}
        {[...Array(5)].map((_, i) => (
          <rect
            key={i}
            x={40 + i * 20}
            y={40 + i * 20}
            width={120 - i * 40}
            height={120 - i * 40}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.3"
            opacity="0.2"
            transform={`rotate(45 100 100)`}
          />
        ))}
      </motion.svg>

      {/* Om Symbol Watermark */}
      <motion.div
        className="absolute top-1/4 right-1/4 text-9xl font-serif text-gold-500"
        animate={{
          opacity: [0.03, 0.08, 0.03],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        ॐ
      </motion.div>
    </div>
  )
}

export default TraditionalWatermarks
