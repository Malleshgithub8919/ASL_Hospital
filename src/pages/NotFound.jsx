import { Link } from 'react-router-dom'
import { Home, CalendarDays } from 'lucide-react'
import { SeoHead } from '../components/common/SeoHead'

export default function NotFound() {
  return <><SeoHead title="Page Not Found | ASL Hospital" description="The requested page could not be found." /><section className="grid min-h-[70vh] place-items-center bg-clinical-blue px-4 py-16"><div className="text-center"><p className="text-sm font-bold uppercase tracking-[0.2em] text-medical-teal">Error 404</p><h1 className="mt-4 text-4xl font-bold text-navy-950">Page not found</h1><p className="mx-auto mt-4 max-w-md leading-7 text-slate-600">The page may have moved or the link may be incorrect.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/" className="btn-secondary"><Home size={17} /> Home</Link><Link to="/appointment" className="btn-primary"><CalendarDays size={17} /> Appointment</Link></div></div></section></>
}
