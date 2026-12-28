import { X } from 'lucide-react'

interface CloseButtonProps {
  onClick: () => void
  label?: string
  className?: string
}

/** Round, touch-friendly (44px) close button reused by every popup. */
export default function CloseButton({ onClick, label = 'Close', className = '' }: CloseButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      data-modal-close
      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/80 bg-white/85 text-rose-500 shadow-[0_8px_24px_-10px_rgba(190,60,100,0.55)] backdrop-blur-md transition duration-200 hover:rotate-90 hover:bg-white hover:text-rose-600 active:scale-90 ${className}`}
    >
      <X className="size-5" strokeWidth={2.4} aria-hidden="true" />
    </button>
  )
}
