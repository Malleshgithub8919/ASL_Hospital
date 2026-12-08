import { Activity, Ambulance, Bone, Cross, HeartPulse, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const icons = { Bone, HeartPulse, Ambulance, Activity, Cross }

export function SpecialtyCard({ item }) {
  const Icon = icons[item.icon] || HeartPulse
  return (
    <Link to={`/specialities#${item.slug}`} className="card group p-6 transition hover:-translate-y-1 hover:border-medical-teal/40">
      <div className="mb-5 grid h-12 w-12 place-items-center rounded-card bg-clinical-aqua text-medical-teal"><Icon size={24} /></div>
      <h3 className="text-lg font-bold text-navy-950">{item.name}</h3>
      <p className="mt-3 min-h-14 text-sm leading-6 text-slate-600">{item.description}</p>
      <span className="mt-5 flex items-center gap-2 text-sm font-semibold text-medical-teal">Explore <ArrowUpRight size={16} className="transition group-hover:translate-x-1" /></span>
    </Link>
  )
}
