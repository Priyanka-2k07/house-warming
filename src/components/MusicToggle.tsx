import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Create audio element (you'll need to add an actual audio file)
    audioRef.current = new Audio()
    // audioRef.current.src = '/path-to-your-music.mp3' // Add your music file
    audioRef.current.loop = true
    audioRef.current.volume = 0.3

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
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play().catch((err) => {
        console.error('Audio play failed:', err)
      })
      setIsPlaying(true)
    }
  }

  // Note: Music will be enabled once you add an audio file
  // For now, the button is visible but won't play anything
  
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleMusic}
      className="fixed bottom-6 left-6 z-50 bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-lg border-2 border-gold-200 hover:border-gold-400 transition-all duration-300"
      aria-label={isPlaying ? 'Mute music' : 'Play music'}
      title={isPlaying ? 'Mute music' : 'Play music (audio file needed)'}
    >
      {isPlaying ? (
        <Volume2 className="w-6 h-6 text-gold-600" />
      ) : (
        <VolumeX className="w-6 h-6 text-sage-600" />
      )}
    </motion.button>
  )
}

export default MusicToggle
