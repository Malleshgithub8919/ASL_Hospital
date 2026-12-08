export function buildWhatsAppUrl(phone, details) {
  const message = [
    'Hello ASL Multi Speciality Hospital,',
    'I would like to request an appointment.',
    '',
    `Patient Name: ${details.patientName}`,
    `Mobile Number: ${details.mobileNumber}`,
    `Department: ${details.department}`,
    `Doctor: ${details.doctor || 'Hospital Team'}`,
    `Preferred Date: ${details.preferredDate}`,
    `Preferred Time: ${details.preferredTime}`,
    `Additional Message: ${details.message || 'Not provided'}`,
    '',
    'Please confirm the appointment. This is a request, not a confirmed booking.',
  ].join('\n')
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
