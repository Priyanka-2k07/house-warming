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
      whileHover={{ scale: 1.05 }}
      className="flex flex-col items-center bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gold-200/50 min-w-[100px] md:min-w-[120px]"
    >
      <motion.div
        key={value}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gold-600 mb-2"
      >
        {String(value).padStart(2, '0')}
      </motion.div>
      <div className="text-sm md:text-base text-sage-600 uppercase tracking-wider font-medium">
        {label}
      </div>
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
