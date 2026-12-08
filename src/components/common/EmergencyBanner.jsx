import { Phone, Clock3 } from 'lucide-react'
import { hospitalConfig } from '../../data/hospital'

export function EmergencyBanner() {
  return (
    <section className="bg-emergency text-white" aria-label="Emergency care">
      <div className="container-site flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3"><Clock3 size={24} /><div><p className="font-heading text-lg font-bold">24/7 Emergency Care</p><p className="text-sm text-white/80">Call for emergency assistance</p></div></div>
        <a href={`tel:${hospitalConfig.phoneHref}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-control bg-white px-5 py-3 text-sm font-bold text-emergency"><Phone size={17} /> Call {hospitalConfig.phoneDisplay}</a>
      </div>
    </section>
  )
}
