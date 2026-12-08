import { doctors } from '../data/doctors'
import { DoctorCard } from '../components/doctors/DoctorCard'
import { SectionHeading } from '../components/common/SectionHeading'
import { SeoHead } from '../components/common/SeoHead'

export default function Doctors() {
  return <>
    <SeoHead title="Doctors at ASL Multi Speciality Hospital" description="View the confirmed doctor profiles at ASL Multi Speciality Hospital." />
    <section aria-label="ASL Multi Speciality Hospitals doctors banner" className="w-full overflow-hidden bg-clinical-blue">
      <img
        src="/images/asl-doctors-banner.png"
        alt="ASL Multi Speciality Hospitals promotional artwork featuring two illustrative doctors and patient-care information. This artwork is not a portrait identification of the named doctors below."
        className="block h-auto w-full"
        fetchPriority="high"
      />
    </section>
    <section className="section-space"><div className="container-site"><SectionHeading eyebrow="Medical Team" title="Confirmed doctor profiles" description="The banner is promotional artwork; the profiles below list the confirmed doctors and qualifications." /><div className="grid gap-6 md:grid-cols-2 lg:max-w-5xl">{doctors.map((doctor) => <DoctorCard key={doctor.name} doctor={doctor} />)}</div></div></section>
  </>
}
