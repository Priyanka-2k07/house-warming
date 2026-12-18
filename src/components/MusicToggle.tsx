import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX, Music } from 'lucide-react'

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [showMusicPrompt, setShowMusicPrompt] = useState(false)

  useEffect(() => {
    // Create audio element with your music file
    const audio = new Audio('/Muthu In Love.mp3')
    audio.loop = true
    audio.volume = 0.4 // 40% volume
    audioRef.current = audio

    // Try to autoplay (works on desktop)
    const tryAutoplay = async () => {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch (err) {
        console.log('Autoplay blocked, showing prompt for user')
        // Show prompt on mobile if autoplay fails
        setShowMusicPrompt(true)
      }
    }

    tryAutoplay()

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true)
        setShowMusicPrompt(false)
      }).catch(console.error)
    }
  }

  const toggleMusic = () => {
    if (!audioRef.current) return

    if (isPlaying) {
      // Pause the audio
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      // Play the audio
      audioRef.current.play().then(() => {
        setIsPlaying(true)
      }).catch((err) => {
        console.error('Audio play failed:', err)
      })
    }
  }

  return (
    <>
      {/* Music Start Prompt - Only shows on mobile when autoplay fails */}
      <AnimatePresence>
        {showMusicPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={startMusic}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gradient-to-br from-gold-100 to-gold-200 p-8 rounded-3xl shadow-2xl border-2 border-gold-400 max-w-sm mx-4 text-center"
              onClick={startMusic}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="inline-block mb-4"
              >
                <Music className="w-16 h-16 text-gold-600" />
              </motion.div>
              <h3 className="text-2xl font-serif font-bold text-gold-800 mb-2">
                Welcome! 🎵
              </h3>
              <p className="text-sage-700 mb-6">
                Tap anywhere to start the celebration music
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-gold-500 to-gold-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg"
                onClick={startMusic}
              >
                Start Music ▶
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Music Toggle Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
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
    </>
  )
}

export default MusicToggle
