import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(true) // Start playing by default
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Create audio element with your music file
    audioRef.current = new Audio('/Muthu In Love.mp3')
    audioRef.current.loop = true
    audioRef.current.volume = 0.4 // 40% volume
    
    // Try to play immediately (unmuted)
    const playPromise = audioRef.current.play()
    
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        // If autoplay is blocked, start muted and show muted icon
        console.log('Autoplay blocked, starting muted:', err)
        if (audioRef.current) {
          audioRef.current.muted = true
          audioRef.current.play()
        }
        setIsPlaying(false)
      })
    }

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
      // Mute the audio (keep playing)
      audioRef.current.muted = true
      setIsPlaying(false)
    } else {
      // Unmute the audio (already playing)
      audioRef.current.muted = false
      audioRef.current.play().catch((err) => {
        console.error('Audio play failed:', err)
      })
      setIsPlaying(true)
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
      aria-label={isPlaying ? 'Mute music' : 'Play music'}
      title={isPlaying ? 'Click to mute music' : 'Click to play music'}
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
