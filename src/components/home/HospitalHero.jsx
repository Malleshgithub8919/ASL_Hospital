import { motion as Motion } from 'framer-motion'
import { ArrowRight, CalendarDays, Check, Phone, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { hospitalConfig } from '../../data/hospital'

const bannerServices = [
  'Orthopedic',
  'Gynecologist',
  'Emergency Services',
  'Ambulance Service',
  'Physiotherapy',
  'Laboratory',
  'Pharmacy',
]

export function HospitalHero() {
  return (
    <>
      <section aria-label="ASL Multi Speciality Hospitals" className="w-full overflow-hidden bg-clinical-blue">
        <img
          className="block h-auto w-full"
          src="/images/asl-hospital-exterior.png"
          alt="ASL Hospitals building exterior in Ravulapalem"
          fetchPriority="high"
        />
      </section>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-cyan-50 via-white to-teal-100">
        <Plus className="pointer-events-none absolute -left-8 top-40 h-32 w-32 text-medical-teal/10" strokeWidth={1} aria-hidden="true" />
        <Plus className="pointer-events-none absolute right-8 top-12 h-16 w-16 text-yellow-400/40" strokeWidth={1} aria-hidden="true" />
        <div className="container-site relative py-10 sm:py-14 md:py-16">
          <Motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mx-auto max-w-4xl text-center">
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-navy-950 sm:text-4xl lg:text-[46px]">
              ASL Multi Speciality Hospitals
            </h1>
            <p className="mt-4 text-lg font-medium leading-7 text-slate-700 sm:text-xl">
              Your Health, Our Priority – Quality Care, Every Time.
            </p>

            <div className="mt-8">
              <h2 className="mb-4 text-sm font-extrabold uppercase tracking-[0.16em] text-medical-teal">Our Services</h2>
              <ul className="grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-4" aria-label="Hospital services">
                {bannerServices.map((service) => (
                  <li key={service} className="flex min-h-12 items-center gap-3 rounded-control border border-white/80 bg-white/85 px-3 py-2 text-sm font-semibold text-navy-950 shadow-sm">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-clinical-lightTeal text-medical-teal"><Check size={15} strokeWidth={3} /></span>
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={`tel:${hospitalConfig.phoneHref}`} className="inline-flex min-h-14 items-center justify-center gap-3 rounded-control bg-yellow-400 px-5 py-3 text-navy-950 shadow-sm transition hover:bg-yellow-300">
                <Phone size={20} fill="currentColor" />
                <span className="text-left"><span className="block text-xs font-bold uppercase tracking-wider">Contact Us</span><span className="block text-lg font-extrabold">+91-9646197777</span></span>
              </a>
              <Link to="/appointment" className="btn-primary min-h-14"><CalendarDays size={18} /> Request Appointment <ArrowRight size={17} /></Link>
            </div>
          </Motion.div>
        </div>
      </section>
    </>
  )
}
