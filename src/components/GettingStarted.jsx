import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Lock, ChevronRight } from 'lucide-react'

export default function GettingStarted({ percent }) {
  const steps = [
    ['Create your account', true],
    ['Choose your service', true],
    ['Complete your profile', percent === 100, '/profile'],
    ['Ask your first question', false, null],
  ]
  const done = steps.filter((s) => s[1]).length
  return (
    <section className="glass p-5">
      <div className="flex items-center justify-between"><h2 className="font-display text-xl font-bold">Getting started</h2><span className="text-xs font-bold text-grape">{done} of {steps.length} done</span></div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-violet-100"><motion.div className="h-full rounded-full bg-gradient-to-r from-grape via-rose to-peach" initial={{ width: 0 }} animate={{ width: `${(done / steps.length) * 100}%` }} transition={{ duration: 1 }} /></div>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {steps.map(([label, ok, to]) => {
          const row = (
            <span className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold ${ok ? 'bg-teal-50 text-teal-700' : 'bg-white/80'}`}>
              <span className={`grid h-6 w-6 place-items-center rounded-full ${ok ? 'bg-teal-500 text-white' : 'border-2 border-violet-200'}`}>{ok && <Check size={14} />}</span>
              {label}
              {!ok && to && <ChevronRight size={16} className="ml-auto text-grape" />}
              {!ok && !to && <span className="ml-auto flex items-center gap-1 text-xs text-muted"><Lock size={11} />Module 2</span>}
            </span>
          )
          return <li key={label}>{!ok && to ? <Link to={to} className="block transition hover:translate-x-1">{row}</Link> : row}</li>
        })}
      </ul>
    </section>
  )
}
