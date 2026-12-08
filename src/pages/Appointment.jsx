import { AppointmentForm } from '../components/appointments/AppointmentForm'
import { SeoHead } from '../components/common/SeoHead'

export default function Appointment() {
  return <>
    <SeoHead title="Request an Appointment | ASL Hospital" description="Submit an appointment request to ASL Multi Speciality Hospital through WhatsApp." />
    <section aria-label="ASL Multi Speciality Hospitals appointment banner" className="w-full overflow-hidden bg-clinical-blue">
      <h1 className="sr-only">Appointment Request</h1>
      <img
        src="/images/asl-appointment-banner.png"
        alt="ASL Multi Speciality Hospitals appointment banner. Choose your time, select your doctor, and confirm your booking. Call +91-9646197777."
        className="block h-auto w-full"
        fetchPriority="high"
      />
    </section>
    <section className="section-space"><AppointmentForm /></section>
  </>
}
