import { motion } from 'framer-motion'

const InvitationHero = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="min-h-screen flex items-start justify-center px-4 pt-4 pb-8 md:py-20 md:items-center relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #2b312c 0%, #3c483d 50%, #4a594c 100%)',
      }}
    >
      {/* Layered Background with Depth */}
      <div className="absolute inset-0">
        {/* Layer 1 - Darkest */}
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background: 'radial-gradient(circle at 30% 50%, rgba(212,175,55,0.1) 0%, transparent 70%)',
          }}
        />
        
        {/* Layer 2 - Mid tone */}
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{ scale: [1.05, 1, 1.05] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background: 'radial-gradient(circle at 70% 50%, rgba(95,114,97,0.2) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Floating Golden Particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-gold-500 rounded-full"
          initial={{
            x: `${Math.random() * 100}%`,
            y: `${Math.random() * 100}%`,
            opacity: 0,
          }}
          animate={{
            y: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Grid Layout: Stacked on mobile (image below text), side-by-side on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr,0.8fr] gap-8 md:gap-12 lg:gap-20 items-center">
          
          {/* LEFT SIDE - Text Content (centered on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-center lg:text-left order-1 px-4 sm:px-6 lg:px-0"
          >
            {/* Top Ornamental Border */}
            <motion.svg
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.5, ease: [0.6, 0.05, 0.01, 0.9] }}
              className="w-full max-w-sm md:max-w-md mx-auto mb-6 md:mb-8"
              viewBox="0 0 400 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0,20 L80,20 M320,20 L400,20"
                stroke="#D4AF37"
                strokeWidth="1"
                opacity="0.3"
              />
              <circle cx="100" cy="20" r="3" fill="#D4AF37" opacity="0.5" />
              <circle cx="300" cy="20" r="3" fill="#D4AF37" opacity="0.5" />
              <path
                d="M120,20 Q140,10 160,20 Q180,30 200,20 Q220,10 240,20 Q260,30 280,20"
                stroke="#D4AF37"
                strokeWidth="1.5"
                fill="none"
                opacity="0.4"
              />
              <circle cx="200" cy="20" r="5" fill="#D4AF37" opacity="0.6" />
            </motion.svg>

            {/* Main Title - English */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mb-6"
            >
              <motion.h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-serif font-bold mb-4 tracking-wide text-gold-400"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 1 }}
              >
                Housewarming Ceremony
              </motion.h1>
            </motion.div>

            {/* Decorative Divider */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 2.2, ease: 'easeOut' }}
              className="flex items-center justify-center gap-4 mb-8"
            >
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold-500" />
              <motion.div animate={{ rotate: [0, 180, 360] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" className="text-gold-500">
                  <circle cx="12" cy="12" r="2" fill="currentColor" />
                  <path d="M12,4 L12,8 M12,16 L12,20 M4,12 L8,12 M16,12 L20,12 M6,6 L9,9 M15,15 L18,18 M18,6 L15,9 M9,15 L6,18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </motion.div>
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold-500" />
            </motion.div>

            {/* Invitation Message - English - Centered on Mobile */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, delay: 2.5 }}
              className="mb-10 space-y-4 max-w-2xl mx-auto"
            >
              {/* First Paragraph */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 2.7 }}
                className="text-base md:text-lg lg:text-xl text-ivory-100 leading-relaxed md:leading-loose font-light space-y-2"
              >
                <p className="mb-3 font-semibold">With the divine blessings of Almighty and the blessings of our elders,</p>
                <p className="mb-4">We cordially invite you and your family to grace the auspicious occasion of our new home's housewarming ceremony.</p>
              </motion.div>

              {/* Second Paragraph */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 3.5 }}
                className="text-base md:text-lg lg:text-xl text-ivory-100 leading-relaxed md:leading-loose font-light space-y-2 pt-4"
              >
                <p className="mb-2">Your presence, warm wishes, and blessings will make our celebration even more joyful and memorable.</p>
                <p className="font-semibold">We look forward to welcoming you and your family!</p>
              </motion.div>
            </motion.div>

            {/* Bottom Ornamental Border */}
            <motion.svg
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.5, delay: 4.2 }}
              className="w-full max-w-sm md:max-w-md mx-auto"
              viewBox="0 0 400 40"
              fill="none"
            >
              <path d="M0,20 L80,20 M320,20 L400,20" stroke="#D4AF37" strokeWidth="1" opacity="0.3" />
              <circle cx="100" cy="20" r="3" fill="#D4AF37" opacity="0.5" />
              <circle cx="300" cy="20" r="3" fill="#D4AF37" opacity="0.5" />
              <path d="M120,20 Q140,10 160,20 Q180,30 200,20 Q220,10 240,20 Q260,30 280,20" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.4" />
              <circle cx="200" cy="20" r="5" fill="#D4AF37" opacity="0.6" />
            </motion.svg>
          </motion.div>

          {/* RIGHT SIDE - Portrait Home Image (Below text on mobile) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative order-2 w-full max-w-sm md:max-w-md mx-auto lg:mx-0"
          >
            {/* Corner Ornaments Only - No Border */}
            <svg className="absolute -top-3 -left-3 w-10 h-10 text-gold-500 opacity-60 z-10" viewBox="0 0 48 48">
              <path d="M0,0 L24,0 M0,0 L0,24 M0,0 L12,12" stroke="currentColor" strokeWidth="2" />
            </svg>
            <svg className="absolute -top-3 -right-3 w-10 h-10 text-gold-500 opacity-60 z-10" viewBox="0 0 48 48">
              <path d="M48,0 L24,0 M48,0 L48,24 M48,0 L36,12" stroke="currentColor" strokeWidth="2" />
            </svg>
            <svg className="absolute -bottom-3 -left-3 w-10 h-10 text-gold-500 opacity-60 z-10" viewBox="0 0 48 48">
              <path d="M0,48 L24,48 M0,48 L0,24 M0,48 L12,36" stroke="currentColor" strokeWidth="2" />
            </svg>
            <svg className="absolute -bottom-3 -right-3 w-10 h-10 text-gold-500 opacity-60 z-10" viewBox="0 0 48 48">
              <path d="M48,48 L24,48 M48,48 L48,24 M48,48 L36,36" stroke="currentColor" strokeWidth="2" />
            </svg>

            {/* Image Container - Maximized Size */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="relative rounded-lg overflow-hidden shadow-2xl"
              style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(212,175,55,0.2)' }}
            >
              {/* Your Home Image - Responsive Size */}
              <img
                src="/HomeImage.jpeg"
                alt="Our New Home"
                className="w-full h-auto object-cover rounded-lg"
                style={{ maxHeight: '600px', minHeight: '350px' }}
                onError={(e) => {
                  // Try alternative paths
                  const img = e.currentTarget as HTMLImageElement;
                  if (img.src.includes('/HomeImage.jpeg')) {
                    img.src = '/Assests/HomeImage.jpeg';
                  } else if (img.src.includes('/Assests/HomeImage.jpeg')) {
                    img.src = '/home-image.jpg';
                  } else {
                    img.style.display = 'none';
                    if (img.nextElementSibling) {
                      (img.nextElementSibling as HTMLElement).classList.remove('hidden');
                    }
                  }
                }}
              />
              
              {/* Placeholder if image doesn't exist yet */}
              <div className="hidden w-full aspect-[4/3] bg-gradient-to-br from-sage-700 to-sage-900 rounded-lg flex items-center justify-center">
                <div className="text-center p-8">
                  <svg className="w-24 h-24 mx-auto mb-4 text-gold-500 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <p className="text-ivory-200 text-lg font-serif mb-2">Your Home Image</p>
                  <p className="text-sage-300 text-sm mb-1">Place HomeImage.jpeg in:</p>
                  <p className="text-sage-300 text-xs font-mono">public/HomeImage.jpeg</p>
                  <p className="text-sage-300 text-xs font-mono">or public/Assests/HomeImage.jpeg</p>
                </div>
              </div>

              {/* Image Overlay Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/40 via-transparent to-transparent pointer-events-none" />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator - Centered Below */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.5, duration: 1 }}
          className="text-center mt-12 md:mt-16"
        >
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-gold-400 text-xl md:text-2xl"
          >
            ↓
          </motion.div>
          <p className="text-ivory-200 text-xs md:text-sm mt-2 opacity-60 font-light tracking-widest">
            SCROLL TO EXPLORE
          </p>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default InvitationHero
