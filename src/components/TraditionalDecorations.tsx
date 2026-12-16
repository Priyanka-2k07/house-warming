import { motion } from 'framer-motion'

const TraditionalDecorations = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 5 }}>
      {/* Oil Lamp (Kuthu Vilakku) - Bottom Corners */}
      <motion.svg
        className="absolute bottom-10 left-10 w-20 h-20 md:w-24 md:h-24 opacity-30"
        viewBox="0 0 100 100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.3, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        {/* Lamp Base */}
        <ellipse cx="50" cy="80" rx="20" ry="8" fill="#D4AF37" opacity="0.6" />
        <rect x="45" y="60" width="10" height="20" fill="#D4AF37" rx="2" />
        {/* Lamp Bowl */}
        <path
          d="M30,60 Q30,45 50,45 Q70,45 70,60 L65,60 Q65,50 50,50 Q35,50 35,60 Z"
          fill="#D4AF37"
        />
        {/* Flame */}
        <motion.g
          animate={{
            y: [0, -3, 0],
            scaleY: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <ellipse cx="50" cy="35" rx="6" ry="12" fill="#FFD700" opacity="0.8" />
          <ellipse cx="50" cy="35" rx="4" ry="8" fill="#FFF5CC" />
        </motion.g>
        {/* Glow */}
        <motion.circle
          cx="50"
          cy="35"
          r="15"
          fill="#FFD700"
          opacity="0.2"
          animate={{
            r: [15, 18, 15],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      </motion.svg>

      {/* Oil Lamp - Right */}
      <motion.svg
        className="absolute bottom-10 right-10 w-20 h-20 md:w-24 md:h-24 opacity-30"
        viewBox="0 0 100 100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.3, y: 0 }}
        transition={{ duration: 1, delay: 0.7 }}
      >
        <ellipse cx="50" cy="80" rx="20" ry="8" fill="#D4AF37" opacity="0.6" />
        <rect x="45" y="60" width="10" height="20" fill="#D4AF37" rx="2" />
        <path
          d="M30,60 Q30,45 50,45 Q70,45 70,60 L65,60 Q65,50 50,50 Q35,50 35,60 Z"
          fill="#D4AF37"
        />
        <motion.g
          animate={{
            y: [0, -3, 0],
            scaleY: [1, 1.1, 1],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <ellipse cx="50" cy="35" rx="6" ry="12" fill="#FFD700" opacity="0.8" />
          <ellipse cx="50" cy="35" rx="4" ry="8" fill="#FFF5CC" />
        </motion.g>
        <motion.circle
          cx="50"
          cy="35"
          r="15"
          fill="#FFD700"
          opacity="0.2"
          animate={{
            r: [15, 18, 15],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
          }}
        />
      </motion.svg>

      {/* Mango Leaf Thoranam - Top Center */}
      <motion.svg
        className="absolute top-0 left-1/2 -translate-x-1/2 w-64 md:w-96 h-16 opacity-25"
        viewBox="0 0 400 60"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 0.25, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* String */}
        <line x1="0" y1="5" x2="400" y2="5" stroke="#8B6914" strokeWidth="2" />
        
        {/* Mango Leaves */}
        {[...Array(9)].map((_, i) => {
          const x = 20 + i * 45
          return (
            <motion.g
              key={i}
              animate={{
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3 + i * 0.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: `${x}px 5px` }}
            >
              <ellipse
                cx={x}
                cy="30"
                rx="8"
                ry="20"
                fill="#5f7261"
                opacity="0.7"
              />
              <line
                x1={x}
                y1="5"
                x2={x}
                y2="30"
                stroke="#4a594c"
                strokeWidth="1.5"
              />
            </motion.g>
          )
        })}
      </motion.svg>

      {/* Temple Bell - Left Side */}
      <motion.svg
        className="absolute top-32 left-8 w-12 h-12 md:w-16 md:h-16 opacity-20"
        viewBox="0 0 60 80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <motion.g
          animate={{
            rotate: [-3, 3, -3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: '30px 10px' }}
        >
          {/* Hook */}
          <rect x="27" y="0" width="6" height="12" fill="#D4AF37" rx="3" />
          {/* Bell Body */}
          <path
            d="M30,15 Q20,20 15,35 L15,45 Q15,50 20,52 L40,52 Q45,50 45,45 L45,35 Q40,20 30,15 Z"
            fill="#D4AF37"
            opacity="0.8"
          />
          {/* Bell Rim */}
          <ellipse cx="30" cy="52" rx="13" ry="4" fill="#B8941F" />
          {/* Clapper */}
          <motion.circle
            cx="30"
            cy="58"
            r="3"
            fill="#8B6914"
            animate={{
              y: [0, 2, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          />
        </motion.g>
      </motion.svg>

      {/* Temple Bell - Right Side */}
      <motion.svg
        className="absolute top-32 right-8 w-12 h-12 md:w-16 md:h-16 opacity-20"
        viewBox="0 0 60 80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <motion.g
          animate={{
            rotate: [3, -3, 3],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: '30px 10px' }}
        >
          <rect x="27" y="0" width="6" height="12" fill="#D4AF37" rx="3" />
          <path
            d="M30,15 Q20,20 15,35 L15,45 Q15,50 20,52 L40,52 Q45,50 45,45 L45,35 Q40,20 30,15 Z"
            fill="#D4AF37"
            opacity="0.8"
          />
          <ellipse cx="30" cy="52" rx="13" ry="4" fill="#B8941F" />
          <motion.circle
            cx="30"
            cy="58"
            r="3"
            fill="#8B6914"
            animate={{
              y: [0, 2, 0],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
            }}
          />
        </motion.g>
      </motion.svg>

      {/* Jasmine Flower Illustrations - Corners */}
      <motion.svg
        className="absolute top-1/4 right-4 w-16 h-16 opacity-15"
        viewBox="0 0 100 100"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {[...Array(5)].map((_, i) => {
          const angle = (i * 360) / 5
          return (
            <ellipse
              key={i}
              cx="50"
              cy="50"
              rx="12"
              ry="25"
              fill="#F5E6D3"
              opacity="0.6"
              transform={`rotate(${angle} 50 50)`}
            />
          )
        })}
        <circle cx="50" cy="50" r="8" fill="#FFD700" opacity="0.7" />
      </motion.svg>

      <motion.svg
        className="absolute bottom-1/4 left-4 w-16 h-16 opacity-15"
        viewBox="0 0 100 100"
        animate={{
          rotate: [0, -360],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {[...Array(5)].map((_, i) => {
          const angle = (i * 360) / 5
          return (
            <ellipse
              key={i}
              cx="50"
              cy="50"
              rx="12"
              ry="25"
              fill="#F5E6D3"
              opacity="0.6"
              transform={`rotate(${angle} 50 50)`}
            />
          )
        })}
        <circle cx="50" cy="50" r="8" fill="#FFD700" opacity="0.7" />
      </motion.svg>

      {/* Lotus Flower - Watermark */}
      <motion.svg
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-32 h-32 opacity-5"
        viewBox="0 0 200 200"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {[...Array(8)].map((_, i) => {
          const angle = (i * 360) / 8
          return (
            <ellipse
              key={i}
              cx="100"
              cy="100"
              rx="20"
              ry="60"
              fill="#D4AF37"
              opacity="0.5"
              transform={`rotate(${angle} 100 100)`}
            />
          )
        })}
        <circle cx="100" cy="100" r="25" fill="#FFD700" opacity="0.6" />
      </motion.svg>
    </div>
  )
}

export default TraditionalDecorations
