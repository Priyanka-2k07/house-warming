import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Create audio element with your music file
    const audio = new Audio('/Muthu In Love.mp3')
    audio.loop = true
    audio.volume = 0.4 // 40% volume
    audioRef.current = audio

    // Try to autoplay silently (works on desktop)
    const tryAutoplay = async () => {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch (err) {
        console.log('Autoplay blocked, user can click to play')
        setIsPlaying(false)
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
  )
}

export default MusicToggle
