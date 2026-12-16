import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const CountdownTimer = () => {
  const eventDate = new Date('2027-01-20T04:30:00+05:30').getTime()
  
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    hasStarted: false,
  })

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

      setTimeRemaining({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
        hasStarted: false,
      })
    }

    calculateTimeRemaining()
    const interval = setInterval(calculateTimeRemaining, 1000)

    return () => clearInterval(interval)
  }, [eventDate])

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      whileHover={{ 
        scale: 1.08,
        rotateY: 10,
        boxShadow: '0 20px 40px rgba(212,175,55,0.3)',
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative flex flex-col items-center bg-gradient-to-br from-white via-gold-50/30 to-white backdrop-blur-sm rounded-2xl p-6 shadow-xl border-2 border-gold-300/40 min-w-[100px] md:min-w-[120px] overflow-hidden"
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          background: 'linear-gradient(135deg, transparent 0%, rgba(212,175,55,0.3) 50%, transparent 100%)',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Number with flip animation */}
      <motion.div
        key={value}
        initial={{ rotateX: -90, opacity: 0 }}
        animate={{ rotateX: 0, opacity: 1 }}
        exit={{ rotateX: 90, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="relative text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-2"
        style={{
          background: 'linear-gradient(135deg, #D4AF37 0%, #B8941F 50%, #D4AF37 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {String(value).padStart(2, '0')}
      </motion.div>

      {/* Label */}
      <div className="relative text-sm md:text-base text-sage-700 uppercase tracking-wider font-semibold">
        {label}
      </div>

      {/* Corner decorations */}
      <motion.div
        className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-gold-400/50"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-gold-400/50"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      />
    </motion.div>
  )

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-sage-50/30 to-ivory-50" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto relative z-10"
      >
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-sage-800 mb-4">
            {timeRemaining.hasStarted ? 'The Celebration Has Begun!' : 'Counting Down'}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-gold-600 mx-auto rounded-full" />
        </div>

        {timeRemaining.hasStarted ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <div className="bg-gradient-to-br from-gold-100 to-gold-200 p-12 rounded-3xl shadow-2xl border-2 border-gold-400 inline-block">
              <p className="text-2xl md:text-4xl font-serif font-bold text-gold-700 mb-4">
                🎉 The celebration is happening now! 🎉
              </p>
              <p className="text-lg text-sage-700">
                May this home be blessed with joy and prosperity
              </p>
            </div>
          </motion.div>
        ) : (
          <>
            {/* Countdown Display */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-8">
              <TimeUnit value={timeRemaining.days} label="Days" />
              <TimeUnit value={timeRemaining.hours} label="Hours" />
              <TimeUnit value={timeRemaining.minutes} label="Minutes" />
              <TimeUnit value={timeRemaining.seconds} label="Seconds" />
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-center text-sage-600 text-sm md:text-base italic"
            >
              Until the auspicious moment arrives
            </motion.p>
          </>
        )}
      </motion.div>
    </section>
  )
}

export default CountdownTimer
