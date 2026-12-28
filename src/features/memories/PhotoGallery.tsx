import { motion } from 'motion/react'
import PhotoCard from './PhotoCard'
import type { Memory } from '../../types'

interface PhotoGalleryProps {
  photos: Memory[]
  onSelect: (index: number) => void
}

/** Responsive, staggered grid of Polaroid photos. */
export default function PhotoGallery({ photos, onSelect }: PhotoGalleryProps) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-5 pt-2 min-[480px]:gap-x-4 min-[480px]:gap-y-6 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-7 lg:grid-cols-4 lg:gap-x-5">
      {photos.map((photo, index) => (
        <motion.li
          key={photo.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + index * 0.055, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <PhotoCard photo={photo} index={index} onOpen={() => onSelect(index)} />
        </motion.li>
      ))}
    </ul>
  )
}
