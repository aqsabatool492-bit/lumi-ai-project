export const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())

export const passwordRules = [
  ['8+ characters', (v) => v.length >= 8],
  ['Capital letter', (v) => /[A-Z]/.test(v)],
  ['Number', (v) => /\d/.test(v)],
  ['Symbol', (v) => /[^A-Za-z0-9]/.test(v)],
]
export const passwordOk = (v) => passwordRules.every(([, test]) => test(v))

export const SEMESTERS = ['', '1', '2', '3', '4', '5', '6', '7', '8']
