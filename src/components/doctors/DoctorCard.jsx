import { UserRound, CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'

export function DoctorCard({ doctor }) {
  return (
    <article className="card overflow-hidden">
      {doctor.image ? (
        <img className="aspect-[1.06/1] w-full bg-clinical-blue object-contain" src={doctor.image} alt={`${doctor.name}, ${doctor.qualifications}, ${doctor.department}`} />
      ) : (
        <div className="grid aspect-[4/3] place-items-center bg-gradient-to-b from-clinical-aqua to-clinical-blue text-medical-teal" role="img" aria-label="Doctor photograph placeholder">
          <div className="grid h-28 w-28 place-items-center rounded-full border-8 border-white/80 bg-clinical-lightTeal"><UserRound size={64} strokeWidth={1.5} /></div>
        </div>
      )}
      <div className="p-6">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-medical-teal">{doctor.image ? 'Doctor profile' : 'Confirmed doctor profile'}</p>
        <h3 className="text-xl font-bold text-navy-950">{doctor.name}</h3>
        <p className="mt-2 text-sm font-semibold text-slate-700">{doctor.qualifications}</p>
        <p className="mt-1 text-sm text-slate-500">{doctor.department}</p>
        {!doctor.image && <p className="mt-4 rounded-control bg-clinical-blue px-3 py-2 text-xs text-slate-600">Photograph: pending authentic client asset</p>}
        <Link to={`/appointment?department=${encodeURIComponent(doctor.department)}&doctor=${encodeURIComponent(doctor.name)}`} className="btn-primary mt-5 w-full"><CalendarDays size={17} /> Request Appointment</Link>
      </div>
    </article>
  )
}
