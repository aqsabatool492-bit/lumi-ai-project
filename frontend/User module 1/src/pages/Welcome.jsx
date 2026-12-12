import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MessagesSquare, Ticket, LayoutGrid } from 'lucide-react'
import Mascot from '../components/Mascot'
import { Logo } from '../components/ui'
import { store } from '../services/api'

const slides = [
  { title: 'Hi, I am Lumi 👋', text: 'Your helper for everyday service questions. Ask in your own words.', icon: MessagesSquare, color: 'from-violet-500 to-fuchsia-500', chips: ['Natural language', 'Remembers context'] },
  { title: 'One agent, many services', text: 'Pick University Services or IT Support. Lumi adapts to the one you choose.', icon: LayoutGrid, color: 'from-pink-500 to-orange-400', chips: ['University', 'IT Support'] },
  { title: 'Humans when you need them', text: 'If Lumi cannot answer, your question becomes a ticket you can track.', icon: Ticket, color: 'from-teal-400 to-sky-500', chips: ['Tracking ID', 'Live status'] },
]

export default function Welcome() {
  const [i, setI] = useState(0)
  const navigate = useNavigate()
  const { title, text, icon: Icon, color, chips } = slides[i]
  const finish = () => { store.set('lumi2_onboarded', true); navigate('/choose-service') }
  const move = (d) => setI((n) => Math.min(Math.max(n + d, 0), slides.length - 1))

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-6">
      <div className="glass p-6 text-center sm:p-8">
        <div className="flex items-center justify-between"><Logo to="/welcome" /><button onClick={finish} className="cursor-pointer text-sm font-bold text-muted hover:text-grape">Skip</button></div>
        <div className="min-h-[27rem]">
          <AnimatePresence mode="wait">
            <motion.section key={i} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }}
              drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, info) => Math.abs(info.offset.x) > 70 && move(info.offset.x < 0 ? 1 : -1)}>
              <div className={`relative mx-auto mt-8 grid h-56 w-56 place-items-center rounded-full bg-gradient-to-br ${color}`}>
                <span className="absolute inset-4 rounded-full bg-white/30" />
                <Mascot size={150} className="pointer-events-none" />
                <motion.span animate={{ y: [0, -10, 0], rotate: [-6, 6, -6] }} transition={{ duration: 3, repeat: Infinity }} className="absolute -right-2 bottom-4 grid h-16 w-16 place-items-center rounded-2xl bg-white text-grape shadow-xl"><Icon size={28} /></motion.span>
              </div>
              <h1 className="mt-6 font-display text-3xl font-bold">{title}</h1>
              <p className="mt-2 text-sm text-muted">{text}</p>
              <div className="mt-4 flex justify-center gap-2">{chips.map((c) => <span key={c} className="rounded-full bg-violet-100 px-3 py-1.5 text-xs font-bold text-grape">{c}</span>)}</div>
            </motion.section>
          </AnimatePresence>
        </div>
        <div className="mb-5 flex justify-center gap-2">
          {slides.map((s, n) => <button key={s.title} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${n === i ? 'w-8 bg-grape' : 'w-2.5 bg-violet-200'}`} />)}
        </div>
        <button onClick={() => (i === slides.length - 1 ? finish() : move(1))} className="btn-primary w-full">{i === slides.length - 1 ? 'Choose my service' : 'Next'}<ArrowRight size={17} /></button>
      </div>
    </main>
  )
}
