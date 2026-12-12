import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Lock, Wand2 } from 'lucide-react'
import AuthLayout from '../components/AuthLayout'
import { Field, Notice, Submit } from '../components/ui'
import { emailOk } from '../components/validation'
import { useAuth } from '../context/AuthContext'
import { useService } from '../context/ServiceContext'

export default function Login() {
  const { login } = useAuth()
  const { id } = useService()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [shy, setShy] = useState(false)
  const bind = (k) => ({ value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) })

  async function submit(e) {
    e.preventDefault()
    setError('')
    if (!emailOk(form.email) || !form.password) return setError('Enter a valid email and your password.')
    setBusy(true)
    try { await login(form) } catch (err) { setError(err.message); setBusy(false) }
  }

  return (
    <AuthLayout title="Welcome back ✨" subtitle="Sign in to continue to your dashboard." shy={shy}>
      <form onSubmit={submit} noValidate className="space-y-4">
        <Field label="Email" icon={Mail} type="email" autoComplete="email" placeholder="you@university.edu" {...bind('email')} />
        <Field label="Password" icon={Lock} type="password" autoComplete="current-password" placeholder="Your password" onFocus={() => setShy(true)} onBlur={() => setShy(false)} {...bind('password')} />
        <div className="text-right"><Link to="/forgot-password" className="text-sm font-bold text-grape hover:underline">Forgot password?</Link></div>
        <Notice message={error} />
        <Submit busy={busy} className="w-full">Sign in</Submit>
        <button type="button" onClick={() => setForm({ email: id === 'it' ? 'it@lumi.com' : 'demo@lumi.edu', password: 'Demo@123' })} className="btn-soft w-full"><Wand2 size={16} />Fill demo account</button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">New here? <Link to="/register" className="font-bold text-rose hover:underline">Create an account</Link></p>
    </AuthLayout>
  )
}
