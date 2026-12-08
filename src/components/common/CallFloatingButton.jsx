import { Phone } from 'lucide-react'
import { hospitalConfig } from '../../data/hospital'

export function CallFloatingButton() {
  return (
    <a href={`tel:${hospitalConfig.phoneHref}`} aria-label={`Call ${hospitalConfig.name}`} className="fixed bottom-[4.5rem] right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-emergency text-white shadow-lg transition hover:scale-105 md:right-6">
      <Phone size={20} />
    </a>
  )
}
