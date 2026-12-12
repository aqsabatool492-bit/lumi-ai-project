import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Lock, KeyRound, ArrowLeft, PartyPopper } from 'lucide-react'
import AuthLayout from '../components/AuthLayout'
import Strength from '../components/Strength'
import { Field, Notice, Submit } from '../components/ui'
import { emailOk, passwordOk } from '../components/validation'
import api from '../services/api'

export default function ForgotPassword() {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [typed, setTyped] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setError('')
    if (step === 1 && !emailOk(email)) return setError('Enter a valid email.')
    if (step === 2 && typed !== code) return setError('That code does not match.')
    if (step === 3 && !passwordOk(password)) return setError('Meet all four password rules.')
    setBusy(true)
    try {
      if (step === 1) setCode(await api.requestReset(email))
      if (step === 3) await api.resetPassword(email, password)
      setStep(step + 1)
    } catch (err) { setError(err.message) }
    setBusy(false)
  }

  return (
    <AuthLayout title="Reset password" subtitle={step < 4 ? `Step ${step} of 3` : 'All done'}>
      <div className="mb-6 flex gap-2">{[1, 2, 3].map((n) => <span key={n} className={`h-2 flex-1 rounded-full transition-colors duration-500 ${n <= step ? 'bg-gradient-to-r from-grape to-rose' : 'bg-violet-100'}`} />)}</div>
      {step === 4 ? (
        <div className="space-y-4 text-center">
          <PartyPopper size={48} className="mx-auto text-rose" />
          <p className="font-bold">Your password has been updated.</p>
          <Link to="/login" className="btn-primary">Sign in now</Link>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-4">
          {step === 1 && <Field key="email" label="Account email" icon={Mail} type="email" value={email} onChange={(e) => setEmail(e.target.value)} />}
          {step === 2 && <>
            <p className="rounded-2xl bg-violet-50 px-4 py-3 text-sm">Demo mode has no email service. Your code is <b className="tracking-widest">{code}</b></p>
            <Field key="code" label="6-digit code" icon={KeyRound} inputMode="numeric" maxLength={6} value={typed} onChange={(e) => setTyped(e.target.value)} />
          </>}
          {step === 3 && <>
            <Field key="password" label="New password" icon={Lock} type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <Strength value={password} />
          </>}
          <Notice message={error} />
          <Submit busy={busy} className="w-full">{['Send code', 'Verify code', 'Save password'][step - 1]}</Submit>
        </form>
      )}
      <Link to="/login" className="mt-6 flex items-center justify-center gap-1 text-sm font-bold text-grape"><ArrowLeft size={15} />Back to sign in</Link>
    </AuthLayout>
  )
}
