import { motion } from 'framer-motion'

const InvitationHero = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #2b312c 0%, #3c483d 50%, #4a594c 100%)',
      }}
    >
      {/* Layered Background with Depth */}
      <div className="absolute inset-0">
        {/* Layer 1 - Darkest */}
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background: 'radial-gradient(circle at 30% 50%, rgba(212,175,55,0.1) 0%, transparent 70%)',
          }}
        />
        
        {/* Layer 2 - Mid tone */}
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{ scale: [1.05, 1, 1.05] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background: 'radial-gradient(circle at 70% 50%, rgba(95,114,97,0.2) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Floating Golden Particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-gold-500 rounded-full"
          initial={{
            x: `${Math.random() * 100}%`,
            y: `${Math.random() * 100}%`,
            opacity: 0,
          }}
          animate={{
            y: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Top Ornamental Border */}
        <motion.svg
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="w-full max-w-md mx-auto mb-12"
          viewBox="0 0 400 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,20 L80,20 M320,20 L400,20"
            stroke="#D4AF37"
            strokeWidth="1"
            opacity="0.6"
          />
          <circle cx="100" cy="20" r="3" fill="#D4AF37" opacity="0.8" />
          <circle cx="300" cy="20" r="3" fill="#D4AF37" opacity="0.8" />
          <path
            d="M120,20 Q140,10 160,20 Q180,30 200,20 Q220,10 240,20 Q260,30 280,20"
            stroke="#D4AF37"
            strokeWidth="1.5"
            fill="none"
            opacity="0.7"
          />
          <circle cx="200" cy="20" r="5" fill="#D4AF37" opacity="0.9" />
          <path
            d="M190,20 L195,15 L200,20 L205,15 L210,20"
            stroke="#D4AF37"
            strokeWidth="1"
            fill="none"
            opacity="0.6"
          />
        </motion.svg>

        {/* Main Title with Staggered Animation */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="mb-8"
        >
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-4 tracking-wide"
            style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #F5E6D3 50%, #D4AF37 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 40px rgba(212,175,55,0.3)',
            }}
          >
            {['H', 'O', 'U', 'S', 'E', 'W', 'A', 'R', 'M', 'I', 'N', 'G'].map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.8 + i * 0.05,
                  ease: 'easeOut',
                }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
            <br />
            {['C', 'E', 'R', 'E', 'M', 'O', 'N', 'Y'].map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 1.5 + i * 0.05,
                  ease: 'easeOut',
                }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>
        </motion.div>

        {/* Decorative Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 2, ease: 'easeOut' }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-500" />
          <motion.div
            animate={{ rotate: [0, 180, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" className="text-gold-500">
              <circle cx="12" cy="12" r="2" fill="currentColor" />
              <path
                d="M12,4 L12,8 M12,16 L12,20 M4,12 L8,12 M16,12 L20,12 M6,6 L9,9 M15,15 L18,18 M18,6 L15,9 M9,15 L6,18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-500" />
        </motion.div>

        {/* Invitation Message with Elegant Reveal */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 2.3 }}
          className="max-w-3xl mx-auto mb-16 px-4"
        >
          <motion.p
            className="text-lg md:text-xl lg:text-2xl text-ivory-100 leading-relaxed font-light tracking-wide"
            style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}
          >
            {[
              'With the blessings of the Almighty and our elders,',
              'we joyfully invite you and your family to grace',
              'the auspicious occasion of our new home.',
              'Your presence and blessings will make',
              'our celebration even more special.',
            ].map((line, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 2.5 + i * 0.3,
                  ease: 'easeOut',
                }}
                className="block mb-2"
              >
                {line}
              </motion.span>
            ))}
          </motion.p>
        </motion.div>

        {/* Bottom Ornamental Border */}
        <motion.svg
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 4, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="w-full max-w-md mx-auto"
          viewBox="0 0 400 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,20 L80,20 M320,20 L400,20"
            stroke="#D4AF37"
            strokeWidth="1"
            opacity="0.6"
          />
          <circle cx="100" cy="20" r="3" fill="#D4AF37" opacity="0.8" />
          <circle cx="300" cy="20" r="3" fill="#D4AF37" opacity="0.8" />
          <path
            d="M120,20 Q140,10 160,20 Q180,30 200,20 Q220,10 240,20 Q260,30 280,20"
            stroke="#D4AF37"
            strokeWidth="1.5"
            fill="none"
            opacity="0.7"
          />
          <circle cx="200" cy="20" r="5" fill="#D4AF37" opacity="0.9" />
        </motion.svg>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.5, duration: 1 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-gold-400 text-2xl"
          >
            ↓
          </motion.div>
          <p className="text-ivory-200 text-sm mt-2 opacity-60 font-light tracking-widest">
            SCROLL TO EXPLORE
          </p>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default InvitationHero
