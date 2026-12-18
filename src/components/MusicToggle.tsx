import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX, Music } from 'lucide-react'

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [showMusicPrompt, setShowMusicPrompt] = useState(false)

  useEffect(() => {
    const audio = new Audio('/Muthu%20In%20Love.mp3') // encoded spaces are safer
    audio.loop = true
    audio.volume = 0.4
    audioRef.current = audio

    let started = false
    const events = ['pointerdown', 'touchstart', 'click', 'keydown'] as const

    const removeListeners = () =>
      events.forEach((e) => window.removeEventListener(e, startOnInteraction))

    const startOnInteraction = async () => {
      if (started) return
      try {
        await audio.play()
        started = true
        setIsPlaying(true)
        setShowMusicPrompt(false)
        removeListeners()
      } catch (err) {
        console.error('Play failed:', err)
      }
    }

    const tryAutoplay = async () => {
      try {
        await audio.play()
        started = true
        setIsPlaying(true)
        removeListeners()
      } catch {
        // Blocked: show the prompt and start on the very first interaction
        setShowMusicPrompt(true)
      }
    }

    // Register first so any early tap/click starts the music
    events.forEach((e) => window.addEventListener(e, startOnInteraction, { passive: true }))

    tryAutoplay()

    return () => {
      removeListeners()
      audio.pause()
      audioRef.current = null
    }
  }, [])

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
      {/* Music Start Prompt - Only shows when autoplay fails */}
      <AnimatePresence>
        {showMusicPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed bottom-20 left-6 z-50 bg-gradient-to-r from-gold-100 to-gold-200 p-4 rounded-2xl shadow-xl border-2 border-gold-400 max-w-xs"
          >
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Music className="w-8 h-8 text-gold-600" />
              </motion.div>
              <p className="text-sm font-semibold text-sage-700">
                Tap anywhere to play music 🎵
              </p>
            </div>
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
