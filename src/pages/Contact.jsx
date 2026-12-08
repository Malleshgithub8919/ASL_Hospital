import { CalendarDays, MapPin, Phone } from 'lucide-react'
import { AppointmentForm } from '../components/appointments/AppointmentForm'
import { WhatsAppIcon } from '../components/common/WhatsAppIcon'
import { hospitalConfig } from '../data/hospital'
import { SectionHeading } from '../components/common/SectionHeading'
import { SeoHead } from '../components/common/SeoHead'

export default function Contact() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hospitalConfig.mapQuery)}`
  const embedUrl = `https://www.google.com/maps?q=${encodeURIComponent(hospitalConfig.mapQuery)}&output=embed`
  return <>
    <SeoHead title="Contact ASL Multi Speciality Hospital" description="Call or get directions to ASL Multi Speciality Hospital in Ravulapalem." />
    <section aria-label="ASL Multi Speciality Hospitals contact banner" className="w-full overflow-hidden bg-clinical-blue">
      <img
        src="/images/asl-contact-banner.png"
        alt="ASL Multi Speciality Hospitals contact banner showing general ward and private room facilities, open 24/7, and the contact number +91-9646197777."
        className="block h-auto w-full"
        fetchPriority="high"
      />
    </section>
    <section className="section-space"><div className="container-site grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><SectionHeading eyebrow="Get in Touch" title="ASL Multi Speciality Hospital" /><div className="grid gap-4"><article className="card p-5"><div className="flex gap-4"><MapPin className="shrink-0 text-medical-teal" /><div><h2 className="font-bold text-navy-950">Address</h2><p className="mt-2 text-sm leading-6 text-slate-600">{hospitalConfig.address}</p></div></div></article><article className="card p-5"><div className="flex gap-4"><Phone className="shrink-0 text-medical-teal" /><div><h2 className="font-bold text-navy-950">Phone</h2><a className="mt-2 block text-sm font-semibold text-medical-teal" href={`tel:${hospitalConfig.phoneHref}`}>{hospitalConfig.phoneDisplay}</a></div></div></article><article className="card p-5"><div className="flex gap-4"><CalendarDays className="shrink-0 text-medical-teal" /><div><h2 className="font-bold text-navy-950">Availability</h2><p className="mt-2 text-sm text-slate-600">24/7 Healthcare Facility</p></div></div></article></div><div className="mt-6 flex flex-col gap-3 sm:flex-row">    <a href={`tel:${hospitalConfig.phoneHref}`} className="btn-emergency"><Phone size={17} /> Emergency Call</a><a href={`https://wa.me/${hospitalConfig.whatsappNumber}`} target="_blank" rel="noreferrer" className="btn-primary"><WhatsAppIcon size={18} /> WhatsApp</a></div></div><div><div className="overflow-hidden rounded-panel border border-slate-200 bg-clinical-blue"><iframe title="Google Maps location for ASL Multi Speciality Hospital" src={embedUrl} className="h-[420px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div><p className="mt-3 text-xs text-slate-500">Map location should be confirmed against the exact hospital pin before final deployment.</p><a href={mapUrl} target="_blank" rel="noreferrer" className="btn-secondary mt-4"><MapPin size={17} /> Open in Google Maps</a></div></div></section>
    <section className="section-space bg-clinical-blue" aria-label="Appointment request form"><AppointmentForm /></section>
  </>
}
