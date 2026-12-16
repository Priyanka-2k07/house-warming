import { motion } from 'framer-motion'

const AnimatedKolam = () => {
  return (
    <motion.div
      className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-5"
      style={{ zIndex: 3 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.05 }}
      transition={{ duration: 2, delay: 2 }}
    >
      <svg
        className="w-96 h-96 md:w-[600px] md:h-[600px]"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Center Circle */}
        <motion.circle
          cx="200"
          cy="200"
          r="40"
          stroke="#D4AF37"
          strokeWidth="2"
          fill="none"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, delay: 2.5 }}
        />

        {/* Concentric Circles */}
        {[60, 80, 100, 120].map((radius, i) => (
          <motion.circle
            key={radius}
            cx="200"
            cy="200"
            r={radius}
            stroke="#D4AF37"
            strokeWidth="1.5"
            fill="none"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, delay: 3 + i * 0.3 }}
          />
        ))}

        {/* Radial Patterns */}
        {[...Array(8)].map((_, i) => {
          const angle = (i * 360) / 8
          const startX = 200 + 40 * Math.cos((angle * Math.PI) / 180)
          const startY = 200 + 40 * Math.sin((angle * Math.PI) / 180)
          const endX = 200 + 120 * Math.cos((angle * Math.PI) / 180)
          const endY = 200 + 120 * Math.sin((angle * Math.PI) / 180)
          
          return (
            <motion.line
              key={i}
              x1={startX}
              y1={startY}
              x2={endX}
              y2={endY}
              stroke="#D4AF37"
              strokeWidth="1.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 4.5 + i * 0.1 }}
            />
          )
        })}

        {/* Decorative Petals */}
        {[...Array(8)].map((_, i) => {
          const angle = (i * 360) / 8 + 22.5
          const cx = 200 + 100 * Math.cos((angle * Math.PI) / 180)
          const cy = 200 + 100 * Math.sin((angle * Math.PI) / 180)
          
          return (
            <motion.g
              key={`petal-${i}`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.6 }}
              transition={{ duration: 0.8, delay: 5.5 + i * 0.1 }}
              style={{ transformOrigin: `${cx}px ${cy}px` }}
            >
              <ellipse
                cx={cx}
                cy={cy}
                rx="15"
                ry="30"
                fill="#D4AF37"
                opacity="0.3"
                transform={`rotate(${angle} ${cx} ${cy})`}
              />
            </motion.g>
          )
        })}

        {/* Inner Geometric Pattern */}
        {[...Array(4)].map((_, i) => {
          const angle = (i * 360) / 4
          const offset = 70
          const x = 200 + offset * Math.cos((angle * Math.PI) / 180)
          const y = 200 + offset * Math.sin((angle * Math.PI) / 180)
          
          return (
            <motion.rect
              key={`square-${i}`}
              x={x - 8}
              y={y - 8}
              width="16"
              height="16"
              stroke="#D4AF37"
              strokeWidth="1.5"
              fill="none"
              transform={`rotate(${45 + angle} ${x} ${y})`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 6 + i * 0.15 }}
            />
          )
        })}

        {/* Connecting Curves */}
        {[...Array(8)].map((_, i) => {
          const angle1 = (i * 360) / 8
          const angle2 = ((i + 1) * 360) / 8
          const x1 = 200 + 120 * Math.cos((angle1 * Math.PI) / 180)
          const y1 = 200 + 120 * Math.sin((angle1 * Math.PI) / 180)
          const x2 = 200 + 120 * Math.cos((angle2 * Math.PI) / 180)
          const y2 = 200 + 120 * Math.sin((angle2 * Math.PI) / 180)
          const midAngle = ((angle1 + angle2) / 2) * (Math.PI / 180)
          const cx = 200 + 135 * Math.cos(midAngle)
          const cy = 200 + 135 * Math.sin(midAngle)
          
          return (
            <motion.path
              key={`curve-${i}`}
              d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
              stroke="#D4AF37"
              strokeWidth="1"
              fill="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 6.5 + i * 0.1 }}
            />
          )
        })}
      </svg>
    </motion.div>
  )
}

export default AnimatedKolam
