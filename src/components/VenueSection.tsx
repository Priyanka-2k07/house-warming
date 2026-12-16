import { motion } from 'framer-motion'
import { MapPin, Navigation } from 'lucide-react'

const VenueSection = () => {
  const handleOpenMaps = () => {
    // Use the new Google Maps short URL
    const directionsUrl = 'https://maps.app.goo.gl/PXWRaK1iJBgfDyMu7'
    
    // Try to open in Maps app on mobile, otherwise browser
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
    
    if (isMobile) {
      // Try native maps first on mobile
      window.location.href = directionsUrl
    } else {
      // Open in new tab on desktop
      window.open(directionsUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <section
      className="py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #2b312c 0%, #3c483d 50%, #4a594c 100%)',
      }}
    >
      {/* Animated Background Pattern */}
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30z' fill='%23D4AF37' fill-opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }}
        animate={{
          backgroundPosition: ['0px 0px', '60px 60px'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto relative z-10"
      >
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="inline-block mb-6"
          >
            <div className="bg-gold-500/10 p-6 rounded-full backdrop-blur-sm border border-gold-500/30">
              <MapPin className="w-12 h-12 text-gold-400" strokeWidth={1.5} />
            </div>
          </motion.div>

          <h2
            className="text-4xl md:text-6xl font-serif font-bold mb-4 tracking-wide"
            style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #F5E6D3 50%, #D4AF37 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Venue
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-32 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto"
          />
        </div>

        {/* Venue Card */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative overflow-hidden rounded-3xl backdrop-blur-sm"
          style={{
            background: 'linear-gradient(135deg, rgba(212,175,55,0.1) 0%, rgba(95,114,97,0.1) 100%)',
            border: '1px solid rgba(212,175,55,0.3)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
          }}
        >
          {/* Decorative Header */}
          <div
            className="relative p-8 border-b overflow-hidden"
            style={{
              borderColor: 'rgba(212,175,55,0.2)',
              background: 'linear-gradient(90deg, rgba(212,175,55,0.05) 0%, rgba(95,114,97,0.05) 100%)',
            }}
          >
            {/* Animated Corner Decoration */}
            <svg
              className="absolute top-0 right-0 w-32 h-32 text-gold-500 opacity-10"
              viewBox="0 0 100 100"
            >
              {[...Array(5)].map((_, i) => (
                <circle
                  key={i}
                  cx="100"
                  cy="0"
                  r={20 + i * 15}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              ))}
            </svg>

            <h3 className="text-3xl md:text-4xl font-sans font-bold text-center text-gold-400 relative z-10 tracking-wide">
              Venue Location
            </h3>
          </div>

          {/* Address and QR Code */}
          <div className="p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Left Side - Address */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="text-left md:pr-8"
              >
                <p className="text-xl md:text-2xl lg:text-3xl font-sans text-ivory-100 leading-relaxed font-medium">
                  580 Nethaji Nagar,
                  <br />
                  Valudhareddy,
                  <br />
                  Villupuram.
                </p>
                <p className="text-sage-300 mt-4 text-base md:text-lg font-sans">Tamil Nadu, India</p>
              </motion.div>

              {/* Right Side - QR Code */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="flex justify-center md:justify-end"
              >
                <div className="relative">
                  {/* QR Code Frame */}
                  <div className="p-4 bg-white rounded-xl shadow-2xl">
                    <img
                      src="/Home Address.png"
                      alt="Location QR Code"
                      className="w-40 h-40 md:w-48 md:h-48"
                    />
                  </div>
                  {/* QR Code Label */}
                  <p className="text-center mt-3 text-sage-300 text-sm font-sans">Scan for directions</p>
                </div>
              </motion.div>
            </div>

            {/* Google Maps Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="flex justify-center"
            >
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 20px 60px rgba(212,175,55,0.4)',
                }}
                whileTap={{ scale: 0.98 }}
                onClick={handleOpenMaps}
                className="group relative px-10 py-5 bg-gradient-to-r from-gold-500 via-gold-600 to-gold-500 text-white rounded-full font-serif font-semibold text-lg shadow-2xl overflow-hidden"
              >
                {/* Animated Shine Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                />

                <span className="relative flex items-center gap-3">
                  <Navigation className="w-5 h-5" />
                  EXPLORE LOCATION
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
              </motion.button>
            </motion.div>

            {/* Decorative Bottom Element */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9 }}
              className="flex items-center justify-center gap-4 mt-10"
            >
              <div className="w-16 h-px bg-gold-400/50" />
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" className="text-gold-500">
                  <path
                    d="M8,0 L10,6 L16,8 L10,10 L8,16 L6,10 L0,8 L6,6 Z"
                    fill="currentColor"
                  />
                </svg>
              </motion.div>
              <div className="w-16 h-px bg-gold-400/50" />
            </motion.div>
          </div>

          {/* Corner Ornaments */}
          <svg
            className="absolute top-4 left-4 w-12 h-12 text-gold-500 opacity-20"
            viewBox="0 0 48 48"
          >
            <path d="M0,0 L24,0 M0,0 L0,24 M0,0 L12,12" stroke="currentColor" strokeWidth="2" />
          </svg>
          <svg
            className="absolute bottom-4 right-4 w-12 h-12 text-gold-500 opacity-20"
            viewBox="0 0 48 48"
          >
            <path
              d="M48,48 L24,48 M48,48 L48,24 M48,48 L36,36"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </motion.div>

        {/* Additional Info */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="text-center mt-10 text-ivory-200/60 text-sm md:text-base italic font-light tracking-wide"
        >
          We look forward to welcoming you to our new home
        </motion.p>
      </motion.div>
    </section>
  )
}

export default VenueSection
