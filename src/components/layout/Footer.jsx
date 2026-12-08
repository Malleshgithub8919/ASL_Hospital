import { Link } from 'react-router-dom'
import { MapPin, Phone } from 'lucide-react'
import { navigation } from '../../data/navigation'
import { specialities } from '../../data/specialities'
import { hospitalConfig } from '../../data/hospital'

export function Footer() {
  return (
    <footer className="bg-navy-950 pb-24 pt-14 text-white md:pb-8">
      <div className="container-site grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-3"><img src={hospitalConfig.logo} alt="" className="h-16 w-16 shrink-0 object-contain" /><span className="font-heading font-bold">ASL Multi Speciality Hospital</span></Link>
          <p className="mt-5 text-sm leading-7 text-white/70">Patient-focused multispeciality healthcare in Ravulapalem.</p>
        </div>
        <div><h2 className="mb-5 font-heading text-lg">Quick Links</h2><div className="grid gap-3">{navigation.map((item) => <Link key={item.to} to={item.to} className="text-sm text-white/70 hover:text-white">{item.label}</Link>)}</div></div>
        <div><h2 className="mb-5 font-heading text-lg">Specialities</h2><div className="grid gap-3">{specialities.map((item) => <Link key={item.slug} to={`/specialities#${item.slug}`} className="text-sm text-white/70 hover:text-white">{item.name}</Link>)}</div></div>
        <div><h2 className="mb-5 font-heading text-lg">Contact</h2><div className="grid gap-4 text-sm text-white/70"><p className="flex gap-3"><MapPin className="mt-1 shrink-0" size={17} />{hospitalConfig.address}</p><a className="flex items-center gap-3 hover:text-white" href={`tel:${hospitalConfig.phoneHref}`}><Phone size={17} /> {hospitalConfig.phoneDisplay}</a></div></div>
      </div>
    </footer>
  )
}
