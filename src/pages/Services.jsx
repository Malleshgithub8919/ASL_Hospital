import { Activity, Ambulance, Bone, CalendarDays, Cross, HeartPulse, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { specialities } from '../data/specialities'
import { hospitalConfig } from '../data/hospital'
import { SectionHeading } from '../components/common/SectionHeading'
import { SeoHead } from '../components/common/SeoHead'

const icons = { Bone, HeartPulse, Ambulance, Activity, Cross }

export default function Services() {
  return <>
    <SeoHead title="Hospital Services" description="View the confirmed services and specialties available at ASL Multi Speciality Hospital." />
    <section aria-label="ASL Multi Speciality Hospitals services banner" className="w-full overflow-hidden bg-clinical-blue">
      <img
        src="/images/asl-services-banner.png"
        alt="ASL Multi Speciality Hospitals services banner featuring orthopedic, gynecologist, emergency, ambulance, physiotherapy, laboratory and pharmacy services, with 24/7 emergency contact at +91-9646197777."
        className="block h-auto w-full"
        fetchPriority="high"
      />
    </section>
    <section className="section-space"><div className="container-site"><SectionHeading eyebrow="Care Areas" title="Confirmed healthcare services" /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{specialities.map((item) => {
      const Icon = icons[item.icon] || HeartPulse
      return <article key={item.slug} className="card p-7"><div className="grid h-12 w-12 place-items-center rounded-card bg-clinical-aqua text-medical-teal"><Icon size={24} /></div><h2 className="mt-5 text-xl font-bold text-navy-950">{item.name}</h2><p className="mt-3 min-h-20 text-sm leading-6 text-slate-600">{item.description}</p><Link to={`/specialities#${item.slug}`} className="mt-5 inline-flex min-h-11 items-center rounded-control font-semibold text-medical-teal">Learn more</Link></article>
    })}</div><div className="mt-10 flex flex-col gap-3 rounded-panel bg-navy-950 p-6 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-heading text-xl font-bold text-white">Need help choosing a department?</h2><p className="mt-2 text-sm text-white/70">Contact the hospital team directly.</p></div><div className="flex flex-col gap-3 sm:flex-row"><a href={`tel:${hospitalConfig.phoneHref}`} className="btn-secondary"><Phone size={17} /> Call Hospital</a><Link to="/appointment" className="btn-primary"><CalendarDays size={17} /> Request Appointment</Link></div></div></div></section>
  </>
}
