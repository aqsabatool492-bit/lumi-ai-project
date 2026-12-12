import { SERVICES } from '../config/services'

export function completion(user, serviceId) {
  const d = user.details?.[serviceId] || {}
  const values = [user.name, user.email, user.userCode, user.phone, d.department]
  if (SERVICES[serviceId].hasSemester) values.push(d.semester)
  return Math.round((values.filter(Boolean).length / values.length) * 100)
}
