import { useCallback, useState } from 'react'
import type { ModalId } from '../types'

/**
 * Tiny piece of app state: which popup (if any) is open.
 * Every feature owns everything that happens *inside* its own popup.
 */
export function useModal() {
  const [activeModal, setActiveModal] = useState<ModalId>(null)

  const openModal = useCallback((id: Exclude<ModalId, null>) => {
    setActiveModal(id)
  }, [])

  const closeModal = useCallback(() => {
    setActiveModal(null)
  }, [])

  return { activeModal, openModal, closeModal }
}
