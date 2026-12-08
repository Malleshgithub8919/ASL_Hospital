import { Link } from 'react-router-dom'
import { HeartHandshake, Eye, Target, CalendarDays } from 'lucide-react'
import { SectionHeading } from '../components/common/SectionHeading'
import { SeoHead } from '../components/common/SeoHead'

export default function About() {
  return <>
    <SeoHead title="About ASL Multi Speciality Hospital" description="Learn about ASL Multi Speciality Hospital's patient-first philosophy and confirmed healthcare services." />
    <section aria-label="ASL Multi Speciality Hospitals promotional banner" className="w-full overflow-hidden bg-clinical-blue">
      <img
        src="/images/asl-about-banner.png"
        alt="ASL Multi Speciality Hospitals promotional banner with service information and an illustrative hospital building."
        className="block h-auto w-full"
        fetchPriority="high"
      />
      <p className="bg-clinical-blue px-4 py-2 text-center text-xs text-slate-600">
        Promotional illustration; building imagery and services shown are not verification of specific facilities.
      </p>
    </section>
    <section className="section-space"><div className="container-site grid items-center gap-12 lg:grid-cols-2"><div><SectionHeading eyebrow="Our Hospital" title="A welcoming environment for patient care" description="ASL Multi Speciality Hospital is focused on serving patients with considerate support across its confirmed specialties." /><p className="leading-7 text-slate-600">We aim to make it easier for patients and families to understand available services, reach the right department and contact the hospital directly.</p></div><figure><img className="h-[420px] w-full rounded-panel object-cover shadow-soft" src="/images/asl-about-hospital-rendering.png" alt="Architectural rendering of a multi-storey hospital building." /><figcaption className="mt-2 text-center text-xs text-slate-500">Architectural rendering; this image is illustrative and does not confirm the hospital's actual building.</figcaption></figure></div></section>
    <section className="section-space bg-clinical-blue"><div className="container-site grid gap-6 md:grid-cols-3"><article className="card p-7"><Target className="text-medical-teal" /><h2 className="mt-5 text-xl font-bold text-navy-950">Our Mission</h2><p className="mt-3 leading-7 text-slate-600">To support patients through clear communication, respectful service and access to the hospital's confirmed care areas.</p></article><article className="card p-7"><Eye className="text-medical-teal" /><h2 className="mt-5 text-xl font-bold text-navy-950">Our Vision</h2><p className="mt-3 leading-7 text-slate-600">To be a trusted local healthcare destination where patients receive attentive, patient-focused support.</p></article><article className="card p-7"><HeartHandshake className="text-medical-teal" /><h2 className="mt-5 text-xl font-bold text-navy-950">Patient-First Approach</h2><p className="mt-3 leading-7 text-slate-600">To encourage informed conversations and help patients navigate their healthcare needs with clarity and dignity.</p></article></div></section>
    <section className="section-space"><div className="container-site"><SectionHeading eyebrow="Healthcare Philosophy" title="Respect, clarity and attentive support" /><div className="grid gap-6 md:grid-cols-2">{['We present only confirmed hospital information.','We provide clear channels to call or request an appointment.','We keep patient information private and do not store it in browser storage.','We encourage patients to confirm appointment details with the hospital team.'].map((text) => <div className="rounded-card border-l-4 border-medical-teal bg-clinical-blue p-5 text-slate-700" key={text}>{text}</div>)}</div><Link to="/appointment" className="btn-primary mt-8"><CalendarDays size={17} /> Request an Appointment</Link></div></section>
  </>
}
