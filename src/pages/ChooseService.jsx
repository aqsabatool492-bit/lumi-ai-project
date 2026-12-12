import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { Logo } from '../components/ui'
import { SERVICES } from '../config/services'
import { useService } from '../context/ServiceContext'
import { useAuth } from '../context/AuthContext'
import { store } from '../services/api'

export default function ChooseService() {
  const { id, choose } = useService()
  const { user } = useAuth()
  const [picked, setPicked] = useState(id)
  const navigate = useNavigate()

  async function go(to) {
    store.set('lumi2_onboarded', true)
    await choose(picked)
    navigate(to)
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-4 py-8 text-center">
      <div className="mx-auto"><Logo /></div>
      <h1 className="mt-6 font-display text-4xl font-bold">How can Lumi <span className="gradient-text italic">help you?</span></h1>
      <p className="mt-2 text-muted">Choose a service. You can switch it any time.</p>
      <div role="radiogroup" aria-label="Service" className="mt-8 grid gap-5 sm:grid-cols-2">
        {Object.entries(SERVICES).map(([key, s], i) => {
          const Icon = s.icon
          const on = picked === key
          return (
            <motion.button key={key} role="radio" aria-checked={on} onClick={() => setPicked(key)} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.12 }} whileHover={{ y: -8 }} whileTap={{ scale: 0.97 }}
              className={`glass relative cursor-pointer overflow-hidden text-left ${on ? 'ring-4 ring-fuchsia-400' : ''}`}>
              <span className={`relative grid h-36 place-items-center bg-gradient-to-br ${s.gradient}`}>
                <span className="absolute -top-10 -right-8 h-32 w-32 rounded-full border-[16px] border-white/20" />
                <span className="float grid h-20 w-20 place-items-center rounded-3xl bg-white/90 text-grape shadow-xl"><Icon size={40} /></span>
              </span>
              {on && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-3 left-3 grid h-8 w-8 place-items-center rounded-full bg-white text-rose"><Check size={18} strokeWidth={3} /></motion.span>}
              <span className="block p-5">
                <b className="font-display text-2xl">{s.name}</b>
                <span className="mt-1 block text-sm text-muted">{s.pitch}</span>
                <span className="mt-3 flex flex-wrap gap-2">{s.topics.map(([t, T]) => <span key={t} className="flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1 text-xs font-bold text-grape"><T size={12} />{t}</span>)}</span>
              </span>
            </motion.button>
          )
        })}
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {user ? <button onClick={() => go('/dashboard')} className="btn-primary">Open my dashboard <ArrowRight size={16} /></button> : <>
          <button onClick={() => go('/register')} className="btn-primary">Create account <ArrowRight size={16} /></button>
          <button onClick={() => go('/login')} className="btn-soft">I already have one</button>
        </>}
      </div>
    </main>
  )
}
