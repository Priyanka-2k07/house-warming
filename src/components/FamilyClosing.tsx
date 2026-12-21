import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

const FamilyClosing = () => {
  const names = ['Govindan, SriRam Tyre Works', 'Chitra Govindan', 'Prabakaran, B.E., CTS', 'Priyanka, B.E.']

  return (
    <section
      className="py-8 md:py-24 px-4 sm:px-6 relative overflow-hidden"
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
          className="flex items-center justify-center gap-4 md:gap-6 mb-8 md:mb-12"
        >
          <div className="w-16 md:w-24 h-px bg-gradient-to-r from-transparent via-gold-500 to-gold-500" />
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
            <svg width="30" height="30" viewBox="0 0 40 40" className="text-gold-500 md:w-10 md:h-10">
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
          <div className="w-16 md:w-24 h-px bg-gradient-to-l from-transparent via-gold-500 to-gold-500" />
        </motion.div>

        {/* Heart Icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
          className="flex justify-center mb-6 md:mb-10"
        >
          <motion.div
            className="relative bg-gold-500/10 p-4 md:p-6 rounded-full backdrop-blur-sm border border-gold-500/30"
            animate={{
              boxShadow: [
                '0 0 20px rgba(212,175,55,0.3)',
                '0 0 40px rgba(212,175,55,0.5)',
                '0 0 20px rgba(212,175,55,0.3)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Heart className="w-7 h-7 md:w-10 md:h-10 text-gold-400 fill-gold-400" />
          </motion.div>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-3xl md:text-7xl font-serif font-bold text-center mb-10 md:mb-16 tracking-wide text-gold-400"
        >
          WITH LOVE
        </motion.h2>

        {/* Names - Elegant card-based layout */}
        <motion.div
          className="grid gap-4 md:gap-6 mb-10 md:mb-16 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          {names.map((name, index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.9 + index * 0.15,
                duration: 0.6,
                ease: 'easeOut',
              }}
              className="relative group"
            >
              <div className="bg-gradient-to-r from-gold-500/10 via-gold-400/5 to-gold-500/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-gold-400/30 shadow-lg hover:shadow-2xl transition-all duration-300">
                <p className="text-lg md:text-3xl font-serif font-bold text-center text-gold-300 leading-relaxed">
                  {name}
                </p>
                
                {/* Decorative corners */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-gold-400/50 rounded-tl-lg" />
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-gold-400/50 rounded-tr-lg" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-gold-400/50 rounded-bl-lg" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-gold-400/50 rounded-br-lg" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative Bottom */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 1.8, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="flex items-center justify-center gap-3 md:gap-4 mb-6 md:mb-10"
        >
          <div className="w-16 md:w-20 h-px bg-gradient-to-r from-transparent to-gold-500" />
          <div className="w-2 h-2 bg-gold-500 rounded-full" />
          <div className="w-10 md:w-12 h-px bg-gold-400" />
          <div className="w-2 h-2 bg-gold-500 rounded-full" />
          <div className="w-16 md:w-20 h-px bg-gradient-to-l from-transparent to-gold-500" />
        </motion.div>

        {/* Closing Message */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2 }}
          className="text-center text-ivory-200/70 text-xs md:text-base italic font-light tracking-widest"
        >
          We eagerly await your gracious presence!
        </motion.p>

        {/* Final Ornament */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2.2, type: 'spring' }}
          className="flex items-center justify-center gap-4 mt-8 md:mt-12"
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
