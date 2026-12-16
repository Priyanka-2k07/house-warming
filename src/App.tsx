import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import AnimatedEnvelope from './components/AnimatedEnvelope'
import InvitationHero from './components/InvitationHero'
import EventDetails from './components/EventDetails'
import CountdownTimer from './components/CountdownTimer'
import VenueSection from './components/VenueSection'
import FamilyClosing from './components/FamilyClosing'
import MusicToggle from './components/MusicToggle'
import ShareButtons from './components/ShareButtons'
import BackToTop from './components/BackToTop'
import FlyingBirds from './components/FlyingBirds'
import FallingPetals from './components/FallingPetals'
import GoldenSparkles from './components/GoldenSparkles'
import TraditionalWatermarks from './components/TraditionalWatermarks'
import TraditionalDecorations from './components/TraditionalDecorations'
import PeacockDecoration from './components/PeacockDecoration'
import AnimatedKolam from './components/AnimatedKolam'
import TempleSilhouette from './components/TempleSilhouette'

function App() {
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false)
  const [showContent, setShowContent] = useState(false)

  const handleEnvelopeOpen = () => {
    setIsEnvelopeOpened(true)
    // Show content after envelope animation completes
    setTimeout(() => {
      setShowContent(true)
    }, 2000)
  }

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-sage-900">
      {/* Animated Opening */}
      <AnimatePresence>
        {!isEnvelopeOpened && (
          <AnimatedEnvelope onOpen={handleEnvelopeOpen} />
        )}
      </AnimatePresence>

      {/* Main Content */}
      {showContent && (
        <>
          {/* Deepest Background Layers */}
          <TempleSilhouette />
          <AnimatedKolam />
          <TraditionalWatermarks />
          
          {/* Traditional South Indian Decorations */}
          <TraditionalDecorations />
          <PeacockDecoration />
          
          {/* Mid-layer Decorative Animations */}
          <FlyingBirds />
          <FallingPetals />
          <GoldenSparkles />

          {/* Fixed Controls */}
          <MusicToggle />
          <BackToTop />

          {/* Invitation Sections */}
          <main className="relative z-10">
            <InvitationHero />
            <EventDetails />
            <CountdownTimer />
            <VenueSection />
            <ShareButtons />
            <FamilyClosing />
          </main>
        </>
      )}
    </div>
  )
}

export default App
