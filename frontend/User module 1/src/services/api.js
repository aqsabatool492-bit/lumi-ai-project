// One place for all data calls. Today it uses a demo store in the browser.
// When the Node/Java + Oracle 19c backend is ready, set VITE_API_URL in a .env file.
import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL
export const http = axios.create({ baseURL: BASE, withCredentials: true })

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
const memory = {}
const get = (key, fallback) => memory[key] ?? read(key, fallback)
const set = (key, value) => {
  memory[key] = value
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage blocked */ }
}

export const store = { get, set }

const wait = (ms = 500) => new Promise((r) => setTimeout(r, ms))
// Demo only: real password hashing belongs on the server.
const scramble = (s) => [...s].reduce((h, c) => (Math.imul(31, h) + c.charCodeAt(0)) | 0, 7).toString(36)
const strip = ({ password, ...user }) => user

const users = () => get('lumi2_users', [
  { id: 1, name: 'Ayesha Khan', email: 'demo@lumi.edu', password: scramble('Demo@123'), userCode: 'BSCS-22-014', phone: '', service: 'university', details: { university: { department: 'Computer Science', semester: '6' } } },
  { id: 2, name: 'Hamza Ali', email: 'it@lumi.com', password: scramble('Demo@123'), userCode: 'EMP-1024', phone: '', service: 'it', details: { it: { department: 'Operations' } } },
])

const log = (userId, type, text) =>
  set('lumi2_activity', [{ id: Date.now() + Math.random(), userId, type, text, at: new Date().toISOString() }, ...get('lumi2_activity', [])].slice(0, 100))

const demo = {
  async register(data) {
    await wait()
    const list = users()
    const email = data.email.trim().toLowerCase()
    if (list.some((u) => u.email === email)) throw new Error('An account with this email already exists.')
    const user = { ...data, id: Date.now(), email, phone: '', password: scramble(data.password) }
    set('lumi2_users', [...list, user])
    log(user.id, 'account', 'Account created')
    set('lumi2_session', user.id)
    return strip(user)
  },
  async login({ email, password }) {
    await wait()
    const user = users().find((u) => u.email === email.trim().toLowerCase() && u.password === scramble(password))
    if (!user) throw new Error('Email or password is incorrect.')
    set('lumi2_session', user.id)
    log(user.id, 'login', 'Signed in')
    return strip(user)
  },
  logout() { set('lumi2_session', 0) },
  current() {
    const user = users().find((u) => u.id === get('lumi2_session', 0))
    return user ? strip(user) : null
  },
  async updateProfile(id, changes) {
    await wait()
    const list = users().map((u) => (u.id === id ? { ...u, ...changes } : u))
    set('lumi2_users', list)
    log(id, 'profile', 'Profile details updated')
    return strip(list.find((u) => u.id === id))
  },
  async updateService(id, service) {
    const list = users().map((u) => (u.id === id ? { ...u, service } : u))
    set('lumi2_users', list)
    log(id, 'account', `Switched to ${service === 'it' ? 'IT Support' : 'University Services'}`)
    return strip(list.find((u) => u.id === id))
  },
  async changePassword(id, current, next) {
    await wait()
    const user = users().find((u) => u.id === id)
    if (user.password !== scramble(current)) throw new Error('Current password is incorrect.')
    set('lumi2_users', users().map((u) => (u.id === id ? { ...u, password: scramble(next) } : u)))
    log(id, 'security', 'Password changed')
  },
  async requestReset(email) {
    await wait()
    if (!users().some((u) => u.email === email.trim().toLowerCase())) throw new Error('No account uses this email.')
    return String(Math.floor(100000 + Math.random() * 900000))
  },
  async resetPassword(email, password) {
    await wait()
    const e = email.trim().toLowerCase()
    set('lumi2_users', users().map((u) => (u.email === e ? { ...u, password: scramble(password) } : u)))
    log(users().find((u) => u.email === e).id, 'security', 'Password reset')
  },
  activity: (userId) => get('lumi2_activity', []).filter((a) => a.userId === userId),
}

export default demo
