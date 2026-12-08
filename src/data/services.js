import { specialities } from './specialities'

export const services = specialities.map((item) => ({
  ...item,
  title: item.name,
}))
