import { motion } from 'framer-motion'
import { Share2, Copy, Check } from 'lucide-react'
import { useState } from 'react'

const ShareButtons = () => {
  const [copied, setCopied] = useState(false)

  const shareMessage = `You're invited to our Housewarming Ceremony!

📅 Date: Wednesday, 20th January 2027
⏰ Time: 4:30 AM - 6:00 AM
📍 Venue: 580 Nethaji Nagar, Valudhareddy, Villupuram

We would be honored by your presence and blessings.

View invitation: ${window.location.href}`

  const handleWhatsAppShare = () => {
    const encodedMessage = encodeURIComponent(shareMessage)
    window.open(`https://wa.me/?text=${encodedMessage}`, '_blank')
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <section
      className="py-24 px-4 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #2b312c 0%, #3c483d 50%, #4a594c 100%)',
      }}
    >
      {/* Animated Grid Pattern */}
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto relative z-10"
      >
        {/* Section Title */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="inline-block mb-6"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <Share2 className="w-12 h-12 text-gold-400" strokeWidth={1.5} />
            </motion.div>
          </motion.div>

          <h2
            className="text-3xl md:text-5xl font-serif font-bold mb-4 tracking-wide"
            style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #F5E6D3 50%, #D4AF37 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Share the Joy
          </h2>

          <p className="text-sage-200 text-sm md:text-base font-light tracking-wide">
            Help us spread the word about our special day
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
          {/* WhatsApp Share */}
          <motion.button
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 20px 60px rgba(37, 211, 102, 0.4)',
            }}
            whileTap={{ scale: 0.98 }}
            onClick={handleWhatsAppShare}
            className="group relative px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full font-serif font-semibold shadow-2xl w-full sm:w-auto overflow-hidden"
          >
            {/* Animated Background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />

            <span className="relative flex items-center justify-center gap-3 text-base md:text-lg">
              <Share2 className="w-5 h-5" />
              Share on WhatsApp
            </span>
          </motion.button>

          {/* Copy Link */}
          <motion.button
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            whileHover={{
              scale: 1.05,
              boxShadow: copied
                ? '0 20px 60px rgba(95, 114, 97, 0.4)'
                : '0 20px 60px rgba(212, 175, 55, 0.4)',
            }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCopyLink}
            className={`group relative px-8 py-4 ${
              copied
                ? 'bg-gradient-to-r from-sage-500 to-sage-600'
                : 'bg-gradient-to-r from-gold-500 to-gold-600'
            } text-white rounded-full font-serif font-semibold shadow-2xl w-full sm:w-auto overflow-hidden transition-all duration-300`}
          >
            {/* Animated Background */}
            {!copied && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
            )}

            <motion.span
              className="relative flex items-center justify-center gap-3 text-base md:text-lg"
              animate={copied ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5" />
                  Link Copied!
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  Copy Invitation Link
                </>
              )}
            </motion.span>
          </motion.button>
        </div>

        {/* Decorative Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 1 }}
          className="flex items-center justify-center gap-4"
        >
          <div className="w-20 h-px bg-gold-400/50" />
          <motion.div
            animate={{ rotate: [0, 180, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          >
            <div className="w-3 h-3 bg-gold-500 rounded-sm rotate-45" />
          </motion.div>
          <div className="w-20 h-px bg-gold-400/50" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default ShareButtons
