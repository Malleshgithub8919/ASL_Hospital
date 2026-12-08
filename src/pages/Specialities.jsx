import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Activity, Ambulance, Bone, Cross, HeartPulse, CalendarDays, Phone } from 'lucide-react'
import { specialities } from '../data/specialities'
import { doctors } from '../data/doctors'
import { hospitalConfig } from '../data/hospital'
import { SeoHead } from '../components/common/SeoHead'

const icons = { Bone, HeartPulse, Ambulance, Activity, Cross }

export default function Specialities() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }, [location.hash])
  return <>
    <SeoHead title="Hospital Specialities" description="Explore confirmed specialties at ASL Multi Speciality Hospital in Ravulapalem." />
    <section aria-label="ASL Multi Speciality Hospitals specialities banner" className="w-full overflow-hidden bg-clinical-blue">
      <img
        src="/images/asl-specialities-banner.png"
        alt="ASL Multi Speciality Hospitals promotional banner showing specialty categories and an illustrative hospital building."
        className="block h-auto w-full"
        fetchPriority="high"
      />
      <p className="bg-clinical-blue px-4 py-2 text-center text-xs text-slate-600">
        Promotional illustration; building imagery and services shown do not verify specific facilities.
      </p>
    </section>
    <section className="section-space"><div className="container-site grid gap-8">{specialities.map((item, index) => {
      const Icon = icons[item.icon] || HeartPulse
      const associatedDoctor = doctors.find((doctor) => doctor.department === item.name)
      return <article id={item.slug} key={item.slug} className="scroll-mt-32 grid overflow-hidden rounded-panel border border-slate-200 lg:grid-cols-[240px_1fr]"><div className="grid min-h-48 place-items-center bg-clinical-aqua text-medical-teal"><Icon size={72} strokeWidth={1.25} /></div><div className="p-7 md:p-9"><p className="text-xs font-bold uppercase tracking-wider text-medical-teal">Department {String(index + 1).padStart(2, '0')}</p><h2 className="mt-3 text-2xl font-bold text-navy-950">{item.name}</h2><p className="mt-4 max-w-3xl leading-7 text-slate-600">{item.description} For specific availability and detailed treatment options, please contact the hospital team directly.</p>{associatedDoctor && <p className="mt-4 text-sm font-semibold text-slate-700">Confirmed doctor: {associatedDoctor.name}</p>}<div className="mt-6 flex flex-col gap-3 sm:flex-row"><Link to="/appointment" className="btn-primary"><CalendarDays size={17} /> Request Appointment</Link><a href={`tel:${hospitalConfig.phoneHref}`} className="btn-secondary"><Phone size={17} /> Call Hospital</a></div></div></article>
    })}</div></section>
  </>
}
