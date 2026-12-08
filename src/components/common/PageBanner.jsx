import { Link } from 'react-router-dom'

export function PageBanner({ title, description, crumbs = [] }) {
  return (
    <section className="bg-navy-950 py-12 text-white md:py-16">
      <div className="container-site">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-white/70">
          <Link to="/" className="hover:text-white">Home</Link>
          {crumbs.map((crumb) => <span key={crumb.label}> <span aria-hidden="true">/</span> {crumb.to ? <Link className="hover:text-white" to={crumb.to}>{crumb.label}</Link> : crumb.label}</span>)}
        </nav>
        <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl leading-7 text-white/75">{description}</p>}
      </div>
    </section>
  )
}
