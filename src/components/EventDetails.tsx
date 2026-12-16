import { motion } from 'framer-motion'
import { Calendar, Clock } from 'lucide-react'

const EventDetails = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] },
    },
  }

  return (
    <section
      className="py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #4a594c 0%, #3c483d 50%, #2b312c 100%)',
      }}
    >
      {/* Parallax Background Layer */}
      <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-6xl mx-auto relative z-10"
      >
        {/* Section Title with Ornamental Design */}
        <motion.div variants={itemVariants} className="text-center mb-20">
          <motion.svg
            className="w-20 h-20 mx-auto mb-6 text-gold-500"
            viewBox="0 0 80 80"
            fill="none"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx="40" cy="40" r="35" stroke="currentColor" strokeWidth="1" opacity="0.3" />
            <circle cx="40" cy="40" r="25" stroke="currentColor" strokeWidth="1" opacity="0.5" />
            <circle cx="40" cy="40" r="15" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
            <circle cx="40" cy="40" r="3" fill="currentColor" />
            {[...Array(8)].map((_, i) => {
              const angle = (i * 360) / 8
              return (
                <line
                  key={i}
                  x1="40"
                  y1="40"
                  x2="40"
                  y2="10"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.4"
                  transform={`rotate(${angle} 40 40)`}
                />
              )
            })}
          </motion.svg>

          <h2
            className="text-4xl md:text-6xl font-serif font-bold mb-4 tracking-wide"
            style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #F5E6D3 50%, #D4AF37 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Event Details
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-32 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto"
          />
        </motion.div>

        {/* Details Grid with Premium Cards */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-12">
          {/* Date Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="relative group"
          >
            <div
              className="relative p-10 rounded-3xl overflow-hidden backdrop-blur-sm"
              style={{
                background: 'linear-gradient(135deg, rgba(212,175,55,0.15) 0%, rgba(95,114,97,0.15) 100%)',
                border: '1px solid rgba(212,175,55,0.3)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
              }}
            >
              {/* Animated Background */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'radial-gradient(circle at center, rgba(212,175,55,0.1) 0%, transparent 70%)',
                }}
              />

              {/* Icon */}
              <motion.div
                className="relative bg-gold-500/20 w-20 h-20 rounded-full flex items-center justify-center mb-8 mx-auto"
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
              >
                <Calendar className="w-10 h-10 text-gold-400" strokeWidth={1.5} />
              </motion.div>

              <div className="relative text-center">
                <h3 className="text-xl font-serif font-semibold text-gold-400 mb-4 tracking-wider">
                  DATE
                </h3>

                <motion.p
                  className="text-4xl md:text-5xl font-serif font-bold text-ivory-100 mb-3"
                  initial={{ scale: 0.9 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                >
                  20th January 2027
                </motion.p>

                <p className="text-sage-300 text-lg">Wednesday</p>
              </div>

              {/* Corner Ornaments */}
              <svg
                className="absolute top-4 left-4 w-8 h-8 text-gold-500 opacity-30"
                viewBox="0 0 32 32"
              >
                <path d="M0,0 L16,0 M0,0 L0,16" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <svg
                className="absolute top-4 right-4 w-8 h-8 text-gold-500 opacity-30"
                viewBox="0 0 32 32"
              >
                <path d="M32,0 L16,0 M32,0 L32,16" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
          </motion.div>

          {/* Time Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="relative group"
          >
            <div
              className="relative p-10 rounded-3xl overflow-hidden backdrop-blur-sm"
              style={{
                background: 'linear-gradient(135deg, rgba(95,114,97,0.15) 0%, rgba(212,175,55,0.15) 100%)',
                border: '1px solid rgba(95,114,97,0.3)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
              }}
            >
              {/* Animated Background */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'radial-gradient(circle at center, rgba(95,114,97,0.1) 0%, transparent 70%)',
                }}
              />

              {/* Icon */}
              <motion.div
                className="relative bg-sage-500/20 w-20 h-20 rounded-full flex items-center justify-center mb-8 mx-auto"
                whileHover={{ rotate: [0, 360], scale: 1.1 }}
                transition={{ duration: 1 }}
              >
                <Clock className="w-10 h-10 text-sage-300" strokeWidth={1.5} />
              </motion.div>

              <div className="relative text-center">
                <h3 className="text-xl font-serif font-semibold text-sage-300 mb-4 tracking-wider">
                  TIME
                </h3>

                <motion.div
                  className="text-ivory-100 mb-3 font-serif"
                  initial={{ scale: 0.9 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                >
                  <span className="text-4xl md:text-5xl font-bold">4:30</span>
                  <span className="text-2xl md:text-3xl font-semibold ml-1">AM</span>
                  <span className="text-3xl md:text-4xl font-bold mx-2">–</span>
                  <span className="text-4xl md:text-5xl font-bold">6:00</span>
                  <span className="text-2xl md:text-3xl font-semibold ml-1">AM</span>
                </motion.div>

                <p className="text-sage-300 text-lg">Early Morning Muhurtham</p>
              </div>

              {/* Corner Ornaments */}
              <svg
                className="absolute bottom-4 left-4 w-8 h-8 text-sage-400 opacity-30"
                viewBox="0 0 32 32"
              >
                <path d="M0,32 L16,32 M0,32 L0,16" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <svg
                className="absolute bottom-4 right-4 w-8 h-8 text-sage-400 opacity-30"
                viewBox="0 0 32 32"
              >
                <path d="M32,32 L16,32 M32,32 L32,16" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Decorative Divider */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-4"
        >
          <motion.div
            className="w-16 h-px bg-gold-400"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
          <motion.div
            animate={{ rotate: [0, 180, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          >
            <div className="w-3 h-3 bg-gold-500 rounded-sm rotate-45 border border-gold-400" />
          </motion.div>
          <motion.div
            className="w-16 h-px bg-gold-400"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default EventDetails
