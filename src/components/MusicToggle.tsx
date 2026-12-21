import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showCover, setShowCover] = useState(true)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = new Audio('/Muthu%20In%20Love.mp3')
    audio.loop = true
    audio.volume = 0.4
    audioRef.current = audio

    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [])

  const openInvitation = async () => {
    setShowCover(false)
    // Start music when they open the invitation
    if (audioRef.current) {
      try {
        await audioRef.current.play()
        setIsPlaying(true)
      } catch (err) {
        console.error('Audio play failed:', err)
      }
    }
  }

  const toggleMusic = () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true)
      }).catch((err) => {
        console.error('Audio play failed:', err)
      })
    }
  }

  return (
    <>
      {/* Invitation Cover - Shows first */}
      {showCover && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-gradient-to-br from-sage-800 via-sage-700 to-sage-900"
          onClick={openInvitation}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-center px-4 w-full cursor-pointer"
          >
            {/* Decorative top border */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="w-full h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent mb-4"
            />

            {/* Tamil Heading */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-4xl md:text-7xl font-serif font-bold text-gold-400 mb-3"
            >
              புதுமனை புகுவிழா
            </motion.h1>

            {/* Decorative icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.9, type: 'spring', stiffness: 200 }}
              className="inline-block my-2"
            >
              <svg width="30" height="30" viewBox="0 0 60 60" className="text-gold-500">
                {[...Array(8)].map((_, i) => {
                  const angle = (i * 360) / 8
                  return (
                    <ellipse
                      key={i}
                      cx="30"
                      cy="30"
                      rx="4"
                      ry="18"
                      fill="currentColor"
                      opacity="0.6"
                      transform={`rotate(${angle} 30 30)`}
                    />
                  )
                })}
                <circle cx="30" cy="30" r="6" fill="currentColor" />
              </svg>
            </motion.div>

            {/* English subtitle */}
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="text-2xl md:text-4xl font-serif font-semibold text-gold-300 mb-3"
            >
              Housewarming Ceremony
            </motion.h2>

            {/* Subtitle with decorative symbols */}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="text-lg md:text-xl text-sage-200 mb-2 italic"
            >
              ✦ A New Beginning, A New Blessing ✦
            </motion.p>

            {/* You're Cordially Invited */}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="text-base md:text-lg text-ivory-200 mb-2 font-semibold"
            >
              You're Cordially Invited
            </motion.p>

            {/* Join us message */}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.7 }}
              className="text-sm md:text-base text-sage-300 mb-6"
            >
              Join us as we celebrate the joy of our new home.
            </motion.p>

            {/* Decorative bottom border */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.3, duration: 1 }}
              className="w-full h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent mt-4 mb-6"
            />

            {/* Call to action with emojis */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.9 }}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-gold-500 via-gold-600 to-gold-500 text-white px-10 py-3 rounded-full font-serif font-semibold text-lg shadow-2xl"
              >
                🏠 Open Invitation ✨
              </motion.button>
            </motion.div>

            {/* Subtle hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="text-sage-300 text-xs mt-4 italic"
            >
              Tap to view the invitation
            </motion.p>
          </motion.div>
        </motion.div>
      )}

      {/* Music Toggle Button - Only shows after cover is dismissed */}
      {!showCover && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleMusic}
          className={`fixed bottom-6 left-6 z-50 backdrop-blur-sm p-4 rounded-full shadow-lg border-2 transition-all duration-300 ${
            isPlaying 
              ? 'bg-green-50/90 border-green-300 hover:border-green-500' 
              : 'bg-gray-50/90 border-gray-300 hover:border-gray-500'
          }`}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          title={isPlaying ? 'Click to pause music' : 'Click to play music'}
        >
          <motion.div
            animate={isPlaying ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {isPlaying ? (
              <Volume2 className="w-6 h-6 text-green-600" />
            ) : (
              <VolumeX className="w-6 h-6 text-gray-600" />
            )}
          </motion.div>
        </motion.button>
      )}
    </>
  )
}

export default MusicToggle
