import { useState } from 'react'
import { User, Mail, IdCard, Phone, GraduationCap, Layers, Lock, ShieldCheck } from 'lucide-react'
import Strength from '../components/Strength'
import { Field, Notice, Reveal, Submit } from '../components/ui'
import { passwordOk, SEMESTERS } from '../components/validation'
import { completion } from '../components/profileCompletion'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import { useService } from '../context/ServiceContext'

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const { id, service } = useService()
  const details = user.details?.[id] || {}
  const [form, setForm] = useState({ name: user.name, phone: user.phone || '', department: details.department || '', semester: details.semester || '' })
  const [pass, setPass] = useState({ current: '', next: '', confirm: '' })
  const [msg, setMsg] = useState({})
  const [msg2, setMsg2] = useState({})
  const [busy, setBusy] = useState('')
  const bind = (k) => ({ value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) })
  const bindPass = (k) => ({ value: pass[k], onChange: (e) => setPass({ ...pass, [k]: e.target.value }) })

  async function save(e) {
    e.preventDefault()
    if (form.name.trim().length < 3) return setMsg({ text: 'Enter your full name.' })
    if (form.phone && !/^\+?[\d\s-]{10,15}$/.test(form.phone)) return setMsg({ text: 'Enter a valid phone number.' })
    setBusy('profile')
    const { department, semester } = form
    await updateProfile({ name: form.name.trim(), phone: form.phone, details: { ...user.details, [id]: { department, semester } } })
    setMsg({ text: 'Profile saved.', ok: true }); setBusy('')
  }

  async function changePassword(e) {
    e.preventDefault()
    if (!passwordOk(pass.next)) return setMsg2({ text: 'New password must meet all four rules.' })
    if (pass.next !== pass.confirm) return setMsg2({ text: 'New passwords do not match.' })
    setBusy('password')
    try {
      await api.changePassword(user.id, pass.current, pass.next)
      setPass({ current: '', next: '', confirm: '' }); setMsg2({ text: 'Password changed.', ok: true })
    } catch (err) { setMsg2({ text: err.message }) }
    setBusy('')
  }

  return (
    <div className="space-y-5">
      <Reveal>
        <section className="glass overflow-hidden">
          <div className="h-28 bg-gradient-to-r from-violet-400 via-pink-400 to-orange-300" />
          <div className="flex flex-wrap items-end gap-4 px-6 pb-5">
            <span className="-mt-10 grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-grape to-rose font-display text-4xl font-bold text-white ring-8 ring-white">{user.name[0].toUpperCase()}</span>
            <div><h1 className="font-display text-2xl font-bold">{user.name}</h1><p className="text-sm text-muted">{service.name}{details.department && ` · ${details.department}`}{service.hasSemester && details.semester && ` · Semester ${details.semester}`}</p></div>
            <span className="ml-auto rounded-full bg-teal-50 px-4 py-2 text-xs font-bold text-teal-700">{completion(user, id)}% complete</span>
          </div>
        </section>
      </Reveal>

      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <form onSubmit={save} noValidate className="glass grid content-start gap-4 p-6 sm:grid-cols-2">
          <h2 className="font-display text-xl font-bold sm:col-span-2">Personal details</h2>
          <Field label="Full name" icon={User} {...bind('name')} />
          <Field label="Phone" icon={Phone} type="tel" placeholder="0300 1234567" {...bind('phone')} />
          <Field label="Email (cannot be changed)" icon={Mail} value={user.email} disabled />
          <Field label={service.idLabel} icon={IdCard} value={user.userCode} disabled />
          <Field label="Department" icon={GraduationCap} options={['', ...service.departments]} {...bind('department')} />
          {service.hasSemester && <Field label="Semester" icon={Layers} options={SEMESTERS} {...bind('semester')} />}
          <div className="space-y-3 sm:col-span-2"><Notice message={msg.text} ok={msg.ok} /><Submit busy={busy === 'profile'}>Save changes</Submit></div>
        </form>

        <form onSubmit={changePassword} noValidate className="glass space-y-4 p-6">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold"><ShieldCheck className="text-mint" />Security</h2>
          <Field label="Current password" icon={Lock} type="password" autoComplete="current-password" {...bindPass('current')} />
          <Field label="New password" icon={Lock} type="password" autoComplete="new-password" {...bindPass('next')} />
          <Strength value={pass.next} />
          <Field label="Confirm new password" icon={Lock} type="password" autoComplete="new-password" {...bindPass('confirm')} />
          <Notice message={msg2.text} ok={msg2.ok} />
          <Submit busy={busy === 'password'}>Update password</Submit>
        </form>
      </div>
    </div>
  )
}
