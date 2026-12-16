import { motion } from 'framer-motion'

const PeacockDecoration = () => {
  return (
    <motion.div
      className="fixed bottom-0 right-0 pointer-events-none overflow-hidden opacity-10"
      style={{ zIndex: 5 }}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 0.1, x: 0 }}
      transition={{ duration: 2, delay: 1 }}
    >
      <svg
        className="w-64 h-64 md:w-96 md:h-96"
        viewBox="0 0 300 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Peacock Tail Feathers */}
        {[...Array(7)].map((_, i) => {
          const angle = -60 + i * 20
          const length = 100 + (3 - Math.abs(i - 3)) * 15
          return (
            <motion.g
              key={i}
              animate={{
                rotate: [angle - 2, angle + 2, angle - 2],
              }}
              transition={{
                duration: 4 + i * 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: '150px 180px' }}
            >
              {/* Feather Stem */}
              <line
                x1="150"
                y1="180"
                x2={150 + length * Math.sin((angle * Math.PI) / 180)}
                y2={180 - length * Math.cos((angle * Math.PI) / 180)}
                stroke="#4a594c"
                strokeWidth="2"
              />
              {/* Feather Eye */}
              <circle
                cx={150 + length * Math.sin((angle * Math.PI) / 180)}
                cy={180 - length * Math.cos((angle * Math.PI) / 180)}
                r="12"
                fill="#5f7261"
                opacity="0.6"
              />
              <circle
                cx={150 + length * Math.sin((angle * Math.PI) / 180)}
                cy={180 - length * Math.cos((angle * Math.PI) / 180)}
                r="8"
                fill="#D4AF37"
                opacity="0.7"
              />
              <circle
                cx={150 + length * Math.sin((angle * Math.PI) / 180)}
                cy={180 - length * Math.cos((angle * Math.PI) / 180)}
                r="4"
                fill="#3c483d"
              />
            </motion.g>
          )
        })}

        {/* Peacock Body */}
        <ellipse cx="150" cy="180" rx="25" ry="35" fill="#5f7261" opacity="0.8" />
        
        {/* Peacock Neck */}
        <path
          d="M150,145 Q155,160 150,180"
          stroke="#4a594c"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Peacock Head */}
        <circle cx="150" cy="140" r="12" fill="#5f7261" opacity="0.8" />
        
        {/* Beak */}
        <path
          d="M150,140 L145,135"
          stroke="#D4AF37"
          strokeWidth="2"
          strokeLinecap="round"
        />
        
        {/* Crown Feathers */}
        {[0, 1, 2].map((i) => (
          <motion.g
            key={`crown-${i}`}
            animate={{
              y: [0, -2, 0],
            }}
            transition={{
              duration: 2 + i * 0.3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.2,
            }}
          >
            <line
              x1={145 + i * 5}
              y1="128"
              x2={145 + i * 5}
              y2="118"
              stroke="#D4AF37"
              strokeWidth="1.5"
            />
            <circle
              cx={145 + i * 5}
              cy="115"
              r="2"
              fill="#D4AF37"
            />
          </motion.g>
        ))}

        {/* Legs */}
        <line x1="145" y1="215" x2="145" y2="235" stroke="#4a594c" strokeWidth="3" />
        <line x1="155" y1="215" x2="155" y2="235" stroke="#4a594c" strokeWidth="3" />
      </svg>
    </motion.div>
  )
}

export default PeacockDecoration
