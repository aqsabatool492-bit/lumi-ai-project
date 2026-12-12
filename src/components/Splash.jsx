import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Mascot from './Mascot'

const steps = ['Waking Lumi up…', 'Connecting your services…', 'Almost ready ✨']

export default function Splash({ onDone }) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setStep((s) => Math.min(s + 1, steps.length - 1)), 700)
    const end = setTimeout(onDone, 2300)
    return () => { clearInterval(t); clearTimeout(end) }
  }, [])

  return (
    <motion.div className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-gradient-to-br from-violet-600 via-fuchsia-500 to-orange-300 text-white"
      exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.45 }} onClick={onDone}>
      <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 160 }} className="relative grid place-items-center">
        {[0, 1, 2].map((i) => (
          <motion.span key={i} className="absolute h-52 w-52 rounded-full border-2 border-white/60" animate={{ scale: [0.8, 1.9], opacity: [0.8, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.6 }} />
        ))}
        <span className="rounded-full bg-white/25 p-6"><Mascot size={160} /></span>
      </motion.div>
      <h1 className="mt-8 font-display text-6xl font-bold">Lumi</h1>
      <p className="mt-1 text-sm font-bold tracking-widest uppercase">Multi-service agent</p>
      <div className="mt-8 h-2 w-56 overflow-hidden rounded-full bg-white/30">
        <motion.div className="h-full rounded-full bg-white" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2.2, ease: 'easeInOut' }} />
      </div>
      <p role="status" className="mt-3 text-sm font-semibold">{steps[step]}</p>
    </motion.div>
  )
}
