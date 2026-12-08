import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowLeft, Check } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { WhatsAppIcon } from '../common/WhatsAppIcon'
import { hospitalConfig } from '../../data/hospital'
import { doctors } from '../../data/doctors'
import { specialities } from '../../data/specialities'
import { buildWhatsAppUrl } from '../../utils/whatsapp'
import { SectionHeading } from '../common/SectionHeading'

const today = () => {
  const date = new Date()
  const offset = date.getTimezoneOffset()
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10)
}

const schema = z.object({
  patientName: z.string().trim().min(2, 'Enter the patient full name').max(80, 'Name must be 80 characters or fewer'),
  mobileNumber: z.string().trim().regex(/^(?:\+91[- ]?)?[6-9]\d{9}$/, 'Enter a valid Indian mobile number'),
  department: z.string().min(1, 'Select a department'),
  doctor: z.string().min(1, 'Select a doctor or the hospital team'),
  preferredDate: z.string().min(1, 'Select a preferred date').refine((value) => value >= today(), 'Preferred date cannot be in the past'),
  preferredTime: z.string().min(1, 'Select a preferred time'),
  message: z.string().trim().max(500, 'Message must be 500 characters or fewer').optional(),
})

export function AppointmentForm() {
  const [params] = useSearchParams()
  const [review, setReview] = useState(null)
  const departmentParam = params.get('department')
  const doctorParam = params.get('doctor')
  const validDepartment = specialities.some((item) => item.name === departmentParam) ? departmentParam : ''
  const [department, setDepartment] = useState(validDepartment)
  const validDoctor = doctors.find((doctor) => doctor.name === doctorParam)?.name || ''

  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      patientName: '',
      mobileNumber: '',
      department: validDepartment,
      doctor: validDoctor,
      preferredDate: '',
      preferredTime: '',
      message: '',
    },
  })
  const availableDoctors = [
    ...doctors.filter((doctor) => doctor.department === department).map((doctor) => doctor.name),
    'Hospital Team',
  ]

  const onSubmit = (values) => setReview(values)

  const sendWhatsApp = () => {
    if (!review) return
    const url = buildWhatsAppUrl(hospitalConfig.whatsappNumber, review)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="container-site grid gap-10 lg:grid-cols-[1fr_360px]">
      {!review ? (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="card p-5 sm:p-8">
          <SectionHeading eyebrow="Request Details" title="Tell us how to reach you" description="All fields marked required must be completed. Your information is not stored locally." />
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Patient Full Name" error={errors.patientName?.message}><input id="patientName" className={`field ${errors.patientName ? 'field-error' : ''}`} placeholder="Enter full name" {...register('patientName')} aria-invalid={!!errors.patientName} /></Field>
            <Field label="Mobile Number" error={errors.mobileNumber?.message}><input id="mobileNumber" className={`field ${errors.mobileNumber ? 'field-error' : ''}`} inputMode="tel" placeholder="+91 00000 00000" {...register('mobileNumber')} aria-invalid={!!errors.mobileNumber} /></Field>
            <Field label="Department" error={errors.department?.message}><select id="department" className={`field ${errors.department ? 'field-error' : ''}`} {...register('department')} onChange={(event) => { setDepartment(event.target.value); setValue('department', event.target.value); setValue('doctor', '') }} aria-invalid={!!errors.department}><option value="">Select department</option>{specialities.map((item) => <option key={item.slug} value={item.name}>{item.name}</option>)}</select></Field>
            <Field label="Doctor" error={errors.doctor?.message}><select id="doctor" className={`field ${errors.doctor ? 'field-error' : ''}`} {...register('doctor')} aria-invalid={!!errors.doctor} disabled={!department}><option value="">Select doctor or hospital team</option>{availableDoctors.map((doctor) => <option key={doctor} value={doctor}>{doctor}</option>)}</select></Field>
            <Field label="Preferred Appointment Date" error={errors.preferredDate?.message}><input id="preferredDate" type="date" min={today()} className={`field ${errors.preferredDate ? 'field-error' : ''}`} {...register('preferredDate')} aria-invalid={!!errors.preferredDate} /></Field>
            <Field label="Preferred Time" error={errors.preferredTime?.message}><select id="preferredTime" className={`field ${errors.preferredTime ? 'field-error' : ''}`} {...register('preferredTime')} aria-invalid={!!errors.preferredTime}><option value="">Select preferred time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></Field>
            <div className="md:col-span-2"><Field label="Additional Message" error={errors.message?.message}><textarea id="message" rows="4" className={`field resize-y ${errors.message ? 'field-error' : ''}`} placeholder="Briefly describe the reason for your visit" {...register('message')} aria-invalid={!!errors.message} /></Field></div>
          </div>
          <button type="submit" className="btn-primary mt-7 w-full">Review Appointment Request</button>
        </form>
      ) : (
        <div className="card p-5 sm:p-8">
          <SectionHeading eyebrow="Review" title="Review your request" description="Check the details below before opening WhatsApp." />
          <dl className="grid gap-4 sm:grid-cols-2">{[
            ['Patient name', review.patientName], ['Mobile number', review.mobileNumber], ['Department', review.department], ['Doctor', review.doctor], ['Preferred date', review.preferredDate], ['Preferred time', review.preferredTime], ['Additional message', review.message || 'Not provided'],
          ].map(([label, value]) => <div className="rounded-card bg-clinical-blue p-4" key={label}><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</dt><dd className="mt-2 break-words font-semibold text-navy-950">{value}</dd></div>)}</dl>
          <div className="mt-6 rounded-card border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950">Your appointment request will be sent to ASL Multi Speciality Hospital through WhatsApp. The hospital team must confirm your appointment.</div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row"><button type="button" className="btn-secondary" onClick={() => setReview(null)}><ArrowLeft size={17} /> Edit Details</button><button type="button" className="btn-primary" onClick={sendWhatsApp}><WhatsAppIcon size={18} /> Send Request via WhatsApp</button></div>
        </div>
      )}
      <aside className="h-fit rounded-panel bg-navy-950 p-7 text-white"><Check className="text-clinical-aqua" /><h2 className="mt-4 text-xl font-bold">Appointment information</h2><p className="mt-3 text-sm leading-7 text-white/75">Submitting this form opens WhatsApp with a prefilled appointment request. It does not confirm or schedule an appointment.</p><a className="mt-5 block text-sm font-semibold text-clinical-aqua hover:underline" href={`tel:${hospitalConfig.phoneHref}`}>{hospitalConfig.phoneDisplay}</a></aside>
    </div>
  )
}

function Field({ label, error, children }) {
  return <div><label className="mb-2 block text-sm font-semibold text-navy-950" htmlFor={children.props.id}>{label}</label>{children}{error && <p className="mt-2 text-sm text-red-700" role="alert">{error}</p>}</div>
}
