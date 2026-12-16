import { motion } from 'framer-motion'
import { Image as ImageIcon } from 'lucide-react'

const PhotoGallery = () => {
  // Placeholder for photos - can be replaced with actual images
  const photos = [
    { id: 1, alt: 'Family Photo 1' },
    { id: 2, alt: 'Family Photo 2' },
    { id: 3, alt: 'New Home Photo 1' },
    { id: 4, alt: 'New Home Photo 2' },
  ]

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-ivory-50 to-sage-50/30" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto relative z-10"
      >
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-sage-800 mb-4">
            Memories & Moments
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-500 to-gold-600 mx-auto rounded-full" />
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group"
            >
              <div className="aspect-square bg-gradient-to-br from-sage-100 to-gold-50 rounded-2xl shadow-lg border-2 border-gold-200/50 overflow-hidden flex items-center justify-center">
                {/* Placeholder - Replace with actual images */}
                <div className="text-center p-6">
                  <ImageIcon className="w-12 h-12 text-gold-400 mx-auto mb-3" strokeWidth={1.5} />
                  <p className="text-sage-600 text-sm font-medium">{photo.alt}</p>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-sage-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Decorative Corner */}
              <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-gold-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-gold-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 text-sage-600 text-sm md:text-base italic"
        >
          More beautiful moments to be captured at the ceremony
        </motion.p>
      </motion.div>
    </section>
  )
}

export default PhotoGallery
