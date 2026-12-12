import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Lock, User, IdCard, GraduationCap, Layers } from 'lucide-react'
import AuthLayout from '../components/AuthLayout'
import Strength from '../components/Strength'
import { Field, Notice, Submit } from '../components/ui'
import { emailOk, passwordOk, SEMESTERS } from '../components/validation'
import { useAuth } from '../context/AuthContext'
import { useService } from '../context/ServiceContext'

const empty = { name: '', userCode: '', email: '', department: '', semester: '', password: '', confirm: '' }

export default function Register() {
  const { register } = useAuth()
  const { id, service } = useService()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const bind = (k) => ({ value: form[k], error: errors[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) })

  async function submit(e) {
    e.preventDefault()
    const x = {}
    if (form.name.trim().length < 3) x.name = 'Enter your full name.'
    if (!form.userCode.trim()) x.userCode = `${service.idLabel} is required.`
    if (!emailOk(form.email)) x.email = 'Enter a valid email.'
    if (!form.department) x.department = 'Choose a department.'
    if (service.hasSemester && !form.semester) x.semester = 'Choose a semester.'
    if (!passwordOk(form.password)) x.password = 'Meet all four password rules.'
    if (form.confirm !== form.password) x.confirm = 'Passwords do not match.'
    setErrors(x); setError('')
    if (Object.keys(x).length) return
    setBusy(true)
    const { confirm, department, semester, ...account } = form
    const data = { ...account, service: id, details: { [id]: { department, semester } } }
    try { await register(data) } catch (err) { setError(err.message); setBusy(false) }
  }

  return (
    <AuthLayout title="Create your account" subtitle={`Joining ${service.name}. It takes less than a minute.`}>
      <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" icon={User} autoComplete="name" {...bind('name')} />
        <Field label={service.idLabel} icon={IdCard} placeholder={service.idPlaceholder} {...bind('userCode')} />
        <div className="sm:col-span-2"><Field label="Email" icon={Mail} type="email" autoComplete="email" {...bind('email')} /></div>
        <Field label="Department" icon={GraduationCap} options={['', ...service.departments]} {...bind('department')} />
        {service.hasSemester && <Field label="Semester" icon={Layers} options={SEMESTERS} {...bind('semester')} />}
        <Field label="Password" icon={Lock} type="password" autoComplete="new-password" {...bind('password')} />
        <Field label="Confirm password" icon={Lock} type="password" autoComplete="new-password" {...bind('confirm')} />
        <div className="space-y-3 sm:col-span-2">
          <Strength value={form.password} />
          <Notice message={error} />
          <Submit busy={busy} className="w-full">Create account</Submit>
        </div>
      </form>
      <p className="mt-6 text-center text-sm text-muted">Already registered? <Link to="/login" className="font-bold text-rose hover:underline">Sign in</Link></p>
    </AuthLayout>
  )
}
