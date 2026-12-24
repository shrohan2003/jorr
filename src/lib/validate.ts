export interface CheckoutForm {
  name: string
  phone: string
  email: string
  address: string
  area: string
}
export type Errors = Partial<Record<keyof CheckoutForm, string>>

/** Accepts 01712345678, 017 1234 5678 and +8801712345678. */
const PHONE = /^(?:\+?88)?01[3-9]\d{8}$/

export function validate(form: CheckoutForm): Errors {
  const errors: Errors = {}
  if (form.name.trim().length < 2) errors.name = 'Enter the name of the person receiving the parcel.'
  if (!PHONE.test(form.phone.replace(/[\s-]/g, ''))) errors.phone = 'Enter an 11-digit mobile number that starts with 01.'
  if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = 'Check the email address, or leave it empty.'
  if (form.address.trim().length < 8) errors.address = 'Enter the house, road and area.'
  if (form.area.trim().length < 2) errors.area = 'Enter the city or district.'
  return errors
}
