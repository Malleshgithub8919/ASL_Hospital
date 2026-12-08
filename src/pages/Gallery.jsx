import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { galleryItems } from '../data/gallery'
import { SectionHeading } from '../components/common/SectionHeading'
import { SeoHead } from '../components/common/SeoHead'

export default function Gallery() {
  const categories = ['All', ...new Set(galleryItems.map((item) => item.category))]
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState(null)
  const filtered = category === 'All' ? galleryItems : galleryItems.filter((item) => item.category === category)

  useEffect(() => {
    if (selected === null) return
    const handleKey = (event) => {
      if (event.key === 'Escape') setSelected(null)
      if (event.key === 'ArrowLeft') setSelected((current) => (current - 1 + filtered.length) % filtered.length)
      if (event.key === 'ArrowRight') setSelected((current) => (current + 1) % filtered.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', handleKey) }
  }, [selected, filtered.length])

  return <>
    <SeoHead title="Hospital Gallery" description="Explore photos submitted for the ASL Multi Speciality Hospital gallery, with conceptual artwork clearly identified." />
    <section aria-label="ASL Multi Speciality Hospitals gallery banner" className="w-full overflow-hidden bg-clinical-blue">
      <img
        src="/images/asl-gallery-banner.png"
        alt="ASL Multi Speciality Hospitals promotional gallery banner with an illustrative hospital building and healthcare services."
        className="block h-auto w-full"
        fetchPriority="high"
      />
      <p className="bg-clinical-blue px-4 py-2 text-center text-xs text-slate-600">
        Promotional illustration; building imagery and services shown do not verify specific facilities.
      </p>
    </section>
    <section className="section-space"><div className="container-site"><SectionHeading eyebrow="Our Environment" title="Hospital image gallery" description="Browse hospital exterior, care environment and facility photographs. The architectural concept image is not the actual ASL facility." /><div className="mb-8 flex gap-2 overflow-x-auto pb-2">{categories.map((item) => <button key={item} type="button" className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold ${category === item ? 'bg-medical-teal text-white' : 'border border-slate-200 bg-white text-slate-700'}`} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((item, index) => <button type="button" key={item.id} className="group relative overflow-hidden rounded-card text-left" onClick={() => setSelected(index)} aria-label={`Open ${item.title}`}><img src={item.src} alt={item.alt} className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" /><span className="absolute inset-x-3 bottom-3 rounded-control bg-navy-950/90 px-4 py-3 text-sm font-semibold text-white">{item.category}<small className="mt-1 block text-xs text-white/70">{item.badge}</small></span></button>)}</div></div></section>
    {selected !== null && <div className="fixed inset-0 z-[60] grid place-items-center bg-navy-950/95 p-4" role="dialog" aria-modal="true" aria-label="Gallery image viewer"><button type="button" className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-white text-navy-950" aria-label="Close gallery" onClick={() => setSelected(null)}><X /></button><button type="button" className="absolute left-3 grid h-12 w-12 place-items-center rounded-full bg-white text-navy-950 sm:left-6" aria-label="Previous image" onClick={() => setSelected((selected - 1 + filtered.length) % filtered.length)}><ChevronLeft /></button><figure className="max-w-5xl"><img src={filtered[selected].src} alt={filtered[selected].alt} className="max-h-[75vh] w-full rounded-card object-contain" /><figcaption className="mt-4 text-center text-sm text-white">{filtered[selected].title} — {filtered[selected].badge}</figcaption></figure><button type="button" className="absolute right-3 grid h-12 w-12 place-items-center rounded-full bg-white text-navy-950 sm:right-6" aria-label="Next image" onClick={() => setSelected((selected + 1) % filtered.length)}><ChevronRight /></button></div>}
  </>
}
