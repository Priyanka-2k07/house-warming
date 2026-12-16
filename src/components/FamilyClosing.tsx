import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

const FamilyClosing = () => {
  const names = ['Govindhan', 'Chitra', 'Prabhakaran, B.E., CTS', 'Priyanka, B.E.']

  return (
    <section
      className="py-24 px-4 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #4a594c 0%, #3c483d 50%, #2b312c 100%)',
      }}
    >
      {/* Soft Lighting Effect */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 30%, rgba(212,175,55,0.1) 0%, transparent 60%)',
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-4xl mx-auto relative z-10"
      >
        {/* Decorative Top */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="flex items-center justify-center gap-6 mb-12"
        >
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold-500 to-gold-500" />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <svg width="40" height="40" viewBox="0 0 40 40" className="text-gold-500">
              {[...Array(8)].map((_, i) => {
                const angle = (i * 360) / 8
                return (
                  <ellipse
                    key={i}
                    cx="20"
                    cy="20"
                    rx="3"
                    ry="12"
                    fill="currentColor"
                    opacity="0.6"
                    transform={`rotate(${angle} 20 20)`}
                  />
                )
              })}
              <circle cx="20" cy="20" r="5" fill="currentColor" />
            </svg>
          </motion.div>
          <div className="w-24 h-px bg-gradient-to-l from-transparent via-gold-500 to-gold-500" />
        </motion.div>

        {/* Heart Icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
          className="flex justify-center mb-10"
        >
          <motion.div
            className="relative bg-gold-500/10 p-6 rounded-full backdrop-blur-sm border border-gold-500/30"
            animate={{
              boxShadow: [
                '0 0 20px rgba(212,175,55,0.3)',
                '0 0 40px rgba(212,175,55,0.5)',
                '0 0 20px rgba(212,175,55,0.3)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Heart className="w-10 h-10 text-gold-400 fill-gold-400" />
          </motion.div>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-5xl md:text-7xl font-serif font-bold text-center mb-16 tracking-wide"
          style={{
            background: 'linear-gradient(135deg, #D4AF37 0%, #F5E6D3 50%, #D4AF37 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          WITH LOVE
        </motion.h2>

        {/* Names - Each on separate line with elegant reveals */}
        <motion.div
          className="space-y-6 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          {names.map((name, index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.9 + index * 0.2,
                duration: 0.8,
                ease: [0.6, 0.05, 0.01, 0.9],
              }}
              className="text-center relative group"
            >
              {/* Decorative Line Before */}
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 -top-3 w-0 h-px bg-gold-500/30 group-hover:w-32 transition-all duration-500"
                style={{ transformOrigin: 'center' }}
              />
              
              <p
                className="text-3xl md:text-4xl font-serif font-semibold tracking-wide relative inline-block"
                style={{
                  background: 'linear-gradient(90deg, #D4AF37 0%, #F5E6D3 50%, #D4AF37 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {name}
                
                {/* Hover Glow Effect */}
                <motion.span
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 blur-xl"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.3), transparent)',
                  }}
                  transition={{ duration: 0.3 }}
                />
              </p>

              {/* Decorative Line After */}
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 -bottom-3 w-0 h-px bg-gold-500/30 group-hover:w-32 transition-all duration-500"
                style={{ transformOrigin: 'center' }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative Bottom */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 1.8, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="flex items-center justify-center gap-4 mb-10"
        >
          <div className="w-20 h-px bg-gradient-to-r from-transparent to-gold-500" />
          <div className="w-2 h-2 bg-gold-500 rounded-full" />
          <div className="w-12 h-px bg-gold-400" />
          <div className="w-2 h-2 bg-gold-500 rounded-full" />
          <div className="w-20 h-px bg-gradient-to-l from-transparent to-gold-500" />
        </motion.div>

        {/* Closing Message */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2 }}
          className="text-center text-ivory-200/70 text-sm md:text-base italic font-light tracking-widest"
        >
          We eagerly await your gracious presence
        </motion.p>

        {/* Final Ornament */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2.2, type: 'spring' }}
          className="flex items-center justify-center gap-4 mt-12"
        >
          <motion.svg
            width="60"
            height="60"
            viewBox="0 0 60 60"
            className="text-gold-500"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx="30" cy="30" r="20" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
            <circle cx="30" cy="30" r="2" fill="currentColor" />
            {[...Array(12)].map((_, i) => {
              const angle = (i * 360) / 12
              const rad = (angle * Math.PI) / 180
              const x = 30 + Math.cos(rad) * 15
              const y = 30 + Math.sin(rad) * 15
              return <circle key={i} cx={x} cy={y} r="1" fill="currentColor" opacity="0.5" />
            })}
          </motion.svg>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default FamilyClosing
