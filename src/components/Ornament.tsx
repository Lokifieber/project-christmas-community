import { Sparkle } from 'lucide-react'

export function Ornament() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-4 text-gold">
      <span className="h-px w-16 bg-linear-to-r from-transparent to-gold/70" />
      <Sparkle size={18} fill="currentColor" strokeWidth={1} />
      <span className="h-px w-16 bg-linear-to-l from-transparent to-gold/70" />
    </div>
  )
}
