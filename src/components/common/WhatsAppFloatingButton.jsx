import { WhatsAppIcon } from './WhatsAppIcon'
import { hospitalConfig } from '../../data/hospital'

export function WhatsAppFloatingButton() {
  return (
    <a href={`https://wa.me/${hospitalConfig.whatsappNumber}`} target="_blank" rel="noreferrer" aria-label="Contact ASL Multi Speciality Hospital on WhatsApp" className="fixed bottom-4 right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 md:right-6">
      <WhatsAppIcon size={30} />
    </a>
  )
}
