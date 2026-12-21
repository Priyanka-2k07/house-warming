import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock } from 'lucide-react'

const EventDetails = () => {
  const eventDate = new Date('2027-01-20T04:30:00+05:30').getTime()
  
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    hasStarted: false,
  })

  const [prevTime, setPrevTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  const [isFirstRender, setIsFirstRender] = useState(true)

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const now = new Date().getTime()
      const difference = eventDate - now

      if (difference <= 0) {
        setTimeRemaining({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          hasStarted: true,
        })
        return
      }

      const newTime = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      }

      setTimeRemaining((current) => {
        setPrevTime({
          days: current.days,
          hours: current.hours,
          minutes: current.minutes,
          seconds: current.seconds,
        })
        return {
          ...newTime,
          hasStarted: false,
        }
      })

      if (isFirstRender) {
        setIsFirstRender(false)
      }
    }

    calculateTimeRemaining()
    const interval = setInterval(calculateTimeRemaining, 1000)

    return () => clearInterval(interval)
  }, [eventDate, isFirstRender])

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

  const TimeUnit = ({ value, label, hasChanged }: { value: number; label: string; hasChanged: boolean }) => (
    <div className="relative flex flex-col items-center bg-gradient-to-br from-white via-gold-50/30 to-white backdrop-blur-sm rounded-2xl p-3 md:p-6 shadow-xl border-2 border-gold-300/40 min-w-[70px] md:min-w-[120px] overflow-hidden">
      <div className="relative text-2xl md:text-5xl lg:text-6xl font-serif font-bold mb-1 md:mb-2">
        {!isFirstRender && hasChanged ? (
          <motion.span
            key={value}
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8941F 50%, #D4AF37 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              display: 'inline-block',
            }}
          >
            {String(value).padStart(2, '0')}
          </motion.span>
        ) : (
          <span
            style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #B8941F 50%, #D4AF37 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {String(value).padStart(2, '0')}
          </span>
        )}
      </div>
      <div className="relative text-xs md:text-base text-sage-700 uppercase tracking-wider font-semibold">
        {label}
      </div>
    </div>
  )

  return (
    <section
      className="py-8 md:py-24 px-4 sm:px-6 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #4a594c 0%, #3c483d 50%, #2b312c 100%)',
      }}
    >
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
        {/* Section Title */}
        <motion.div variants={itemVariants} className="text-center mb-8 md:mb-20">
          <motion.svg
            className="w-12 h-12 md:w-20 md:h-20 mx-auto mb-3 md:mb-6 text-gold-500"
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
            className="text-2xl md:text-6xl font-serif font-bold mb-2 md:mb-4 tracking-wide"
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

        {/* Date & Time Grid */}
        <div className="grid md:grid-cols-2 gap-4 md:gap-12 mb-8 md:mb-16">
          {/* Date Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="relative group"
          >
            <div
              className="relative p-6 md:p-10 rounded-3xl overflow-hidden backdrop-blur-sm"
              style={{
                background: 'linear-gradient(135deg, rgba(212,175,55,0.15) 0%, rgba(95,114,97,0.15) 100%)',
                border: '1px solid rgba(212,175,55,0.3)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
              }}
            >
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'radial-gradient(circle at center, rgba(212,175,55,0.1) 0%, transparent 70%)',
                }}
              />

              <motion.div
                className="relative bg-gold-500/20 w-12 h-12 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-4 md:mb-8 mx-auto"
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
              >
                <Calendar className="w-6 h-6 md:w-10 md:h-10 text-gold-400" strokeWidth={1.5} />
              </motion.div>

              <div className="relative text-center">
                <h3 className="text-base md:text-xl font-serif font-semibold text-gold-400 mb-2 md:mb-4 tracking-wider">
                  DATE
                </h3>

                <motion.p
                  className="text-2xl md:text-5xl font-serif font-bold text-ivory-100 mb-2 md:mb-3"
                  initial={{ scale: 0.9 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                >
                  20th January 2027
                </motion.p>

                <p className="text-sage-300 text-sm md:text-lg">Wednesday</p>
              </div>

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
              className="relative p-6 md:p-10 rounded-3xl overflow-hidden backdrop-blur-sm"
              style={{
                background: 'linear-gradient(135deg, rgba(95,114,97,0.15) 0%, rgba(212,175,55,0.15) 100%)',
                border: '1px solid rgba(95,114,97,0.3)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
              }}
            >
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'radial-gradient(circle at center, rgba(95,114,97,0.1) 0%, transparent 70%)',
                }}
              />

              <motion.div
                className="relative bg-sage-500/20 w-12 h-12 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-4 md:mb-8 mx-auto"
                whileHover={{ rotate: [0, 360], scale: 1.1 }}
                transition={{ duration: 1 }}
              >
                <Clock className="w-6 h-6 md:w-10 md:h-10 text-sage-300" strokeWidth={1.5} />
              </motion.div>

              <div className="relative text-center">
                <h3 className="text-base md:text-xl font-serif font-semibold text-sage-300 mb-2 md:mb-4 tracking-wider">
                  TIME
                </h3>

                <motion.div
                  className="text-ivory-100 mb-2 md:mb-3 font-serif"
                  initial={{ scale: 0.9 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                >
                  <span className="text-2xl md:text-5xl font-bold">4:30</span>
                  <span className="text-lg md:text-3xl font-semibold ml-1">AM</span>
                  <span className="text-xl md:text-4xl font-bold mx-2">–</span>
                  <span className="text-2xl md:text-5xl font-bold">6:00</span>
                  <span className="text-lg md:text-3xl font-semibold ml-1">AM</span>
                </motion.div>

                <p className="text-sage-300 text-sm md:text-lg">Early Morning Muhurtham</p>
              </div>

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

        {/* Countdown Section */}
        <motion.div
          variants={itemVariants}
          className="mt-8 md:mt-16"
        >
          <div className="text-center mb-4 md:mb-8">
            <h3 className="text-xl md:text-4xl font-serif font-bold text-gold-400 mb-1 md:mb-2">
              Counting Down
            </h3>
            <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-gold-500 to-gold-600 mx-auto rounded-full" />
          </div>

          {!timeRemaining.hasStarted && (
            <>
              <div className="flex flex-wrap justify-center gap-2 md:gap-6 mb-4 md:mb-6">
                <TimeUnit 
                  value={timeRemaining.days} 
                  label="Days" 
                  hasChanged={timeRemaining.days !== prevTime.days}
                />
                <TimeUnit 
                  value={timeRemaining.hours} 
                  label="Hours" 
                  hasChanged={timeRemaining.hours !== prevTime.hours}
                />
                <TimeUnit 
                  value={timeRemaining.minutes} 
                  label="Minutes" 
                  hasChanged={timeRemaining.minutes !== prevTime.minutes}
                />
                <TimeUnit 
                  value={timeRemaining.seconds} 
                  label="Seconds" 
                  hasChanged={timeRemaining.seconds !== prevTime.seconds}
                />
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="text-center text-sage-300 text-sm md:text-base italic"
              >
                Until the auspicious moment arrives
              </motion.p>
            </>
          )}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default EventDetails
