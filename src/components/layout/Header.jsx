import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, CalendarDays } from 'lucide-react'
import { navigation } from '../../data/navigation'
import { hospitalConfig } from '../../data/hospital'

export function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="container-site flex h-20 items-center justify-between">
          <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="ASL Multi Speciality Hospital home" onClick={() => setOpen(false)}>
            <img src={hospitalConfig.logo} alt="" className="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16" />
            <span className="max-w-[210px] text-sm font-bold leading-tight text-navy-950 sm:text-base">ASL Multi Speciality <span className="block font-medium text-medical-teal">Hospital</span></span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {navigation.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `rounded-control px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-clinical-blue text-medical-teal' : 'text-slate-700 hover:text-medical-teal'}`}>{item.label}</NavLink>
            ))}
          </nav>
          <Link to="/appointment" className="btn-primary hidden lg:inline-flex"><CalendarDays size={17} /> Appointment</Link>
          <button type="button" className="grid h-11 w-11 place-items-center rounded-control border border-slate-200 text-navy-950 lg:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><Menu /></button>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button className="absolute inset-0 bg-navy-950/50" aria-label="Close menu" onClick={() => setOpen(false)} />
          <aside className="absolute right-0 top-0 h-full w-[min(88%,360px)] bg-white p-5 shadow-2xl" role="dialog" aria-modal="true" aria-label="Mobile navigation">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-heading font-bold text-navy-950">Menu</span>
              <button type="button" className="grid h-11 w-11 place-items-center rounded-control border border-slate-200" aria-label="Close menu" onClick={() => setOpen(false)}><X /></button>
            </div>
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `border-b border-slate-100 px-2 py-4 font-medium ${isActive ? 'text-medical-teal' : 'text-navy-950'}`}>{item.label}</NavLink>
              ))}
            </nav>
            <Link to="/appointment" onClick={() => setOpen(false)} className="btn-primary mt-6 w-full"><CalendarDays size={17} /> Book Appointment</Link>
          </aside>
        </div>
      )}
    </>
  )
}
