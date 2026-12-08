export function SectionHeading({ eyebrow, title, description, align = 'left', light = false }) {
  return (
    <div className={`mb-10 max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className={`mb-3 text-xs font-bold uppercase tracking-[0.2em] ${light ? 'text-clinical-aqua' : 'text-medical-teal'}`}>{eyebrow}</p>}
      <h2 className={`text-3xl font-bold tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-navy-950'}`}>{title}</h2>
      {description && <p className={`mt-4 text-base leading-7 ${light ? 'text-white/75' : 'text-slate-600'}`}>{description}</p>}
    </div>
  )
}
