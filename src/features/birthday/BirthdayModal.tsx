import Modal from '../../components/common/Modal'
import BirthdayCard from './BirthdayCard'

interface BirthdayModalProps {
  onClose: () => void
}

/** Birthday card popup: a soft, dreamy stage for the floating 3D card. */
export default function BirthdayModal({ onClose }: BirthdayModalProps) {
  return (
    <Modal onClose={onClose} labelledBy="birthday-title" tone="birthday" className="max-w-xl">
      <div className="scroll-soft flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-4 pt-16 pb-7 sm:px-8 sm:pt-16 sm:pb-9">
        <BirthdayCard />
        <p className="mt-5 text-center font-hand text-lg text-rose-500/90 sm:text-xl">
          one more little wish, from my heart to yours
        </p>
      </div>
    </Modal>
  )
}
