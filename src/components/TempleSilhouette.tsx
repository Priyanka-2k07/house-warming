import { motion } from 'framer-motion'

const TempleSilhouette = () => {
  return (
    <motion.div
      className="fixed bottom-0 left-1/2 -translate-x-1/2 pointer-events-none opacity-5"
      style={{ zIndex: 2 }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 0.05, y: 0 }}
      transition={{ duration: 2, delay: 1.5 }}
    >
      <svg
        className="w-full h-48 md:h-64"
        viewBox="0 0 800 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main Temple Structure */}
        <g opacity="0.8">
          {/* Central Tower (Vimana) */}
          <path
            d="M350,200 L350,80 L370,60 L380,65 L390,60 L400,65 L410,60 L420,65 L430,60 L450,80 L450,200 Z"
            fill="#4a594c"
          />
          
          {/* Tower Top */}
          <path
            d="M370,60 L390,20 L410,40 L430,20 L450,60 Z"
            fill="#5f7261"
          />
          
          {/* Decorative Kalasam (Top ornament) */}
          <circle cx="400" cy="15" r="8" fill="#D4AF37" opacity="0.6" />
          <rect x="398" y="5" width="4" height="10" fill="#D4AF37" opacity="0.6" />
          
          {/* Left Wing */}
          <rect x="280" y="140" width="70" height="60" fill="#5f7261" />
          <path
            d="M280,140 L300,120 L330,120 L350,140 Z"
            fill="#4a594c"
          />
          
          {/* Right Wing */}
          <rect x="450" y="140" width="70" height="60" fill="#5f7261" />
          <path
            d="M450,140 L470,120 L500,120 L520,140 Z"
            fill="#4a594c"
          />
          
          {/* Pillars */}
          {[300, 320, 340, 460, 480, 500].map((x, i) => (
            <rect
              key={i}
              x={x}
              y="160"
              width="6"
              height="40"
              fill="#3c483d"
              opacity="0.7"
            />
          ))}
          
          {/* Temple Steps */}
          <rect x="340" y="195" width="120" height="5" fill="#3c483d" opacity="0.5" />
          <rect x="330" y="190" width="140" height="5" fill="#3c483d" opacity="0.5" />
          <rect x="320" y="185" width="160" height="5" fill="#3c483d" opacity="0.5" />
          
          {/* Decorative Details */}
          {[380, 390, 400, 410, 420].map((x, i) => (
            <circle
              key={`detail-${i}`}
              cx={x}
              cy="90"
              r="3"
              fill="#D4AF37"
              opacity="0.4"
            />
          ))}
        </g>

        {/* Side Gopurams (Entrance Towers) */}
        <g opacity="0.6">
          {/* Left Gopuram */}
          <rect x="150" y="150" width="80" height="50" fill="#5f7261" />
          <path
            d="M150,150 L170,100 L190,110 L210,100 L230,150 Z"
            fill="#4a594c"
          />
          
          {/* Right Gopuram */}
          <rect x="570" y="150" width="80" height="50" fill="#5f7261" />
          <path
            d="M570,150 L590,100 L610,110 L630,100 L650,150 Z"
            fill="#4a594c"
          />
        </g>

        {/* Decorative Flags */}
        {[190, 400, 610].map((x, i) => (
          <motion.g
            key={`flag-${i}`}
            animate={{
              rotate: [0, 5, 0, -5, 0],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: `${x}px 100px` }}
          >
            <line
              x1={x}
              y1="100"
              x2={x}
              y2="20"
              stroke="#D4AF37"
              strokeWidth="2"
              opacity="0.5"
            />
            <path
              d={`M${x},20 L${x + 20},30 L${x},40 Z`}
              fill="#D4AF37"
              opacity="0.4"
            />
          </motion.g>
        ))}
      </svg>
    </motion.div>
  )
}

export default TempleSilhouette
