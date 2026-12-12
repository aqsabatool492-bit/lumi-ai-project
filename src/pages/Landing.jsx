import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Bot, Compass, Ticket, MessagesSquare, Star, UserRound, Sparkles } from 'lucide-react'
import Mascot from '../components/Mascot'
import { Logo, Reveal } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import { useService } from '../context/ServiceContext'

const features = [
  [UserRound, 'Personal dashboard', 'Your account, activity and profile in one place.', 'from-violet-500 to-fuchsia-500', true],
  [Bot, 'AI assistant', 'Ask in plain words and get contextual answers.', 'from-pink-500 to-rose-400'],
  [Compass, 'Service discovery', 'Search and filter every service.', 'from-orange-400 to-amber-400'],
  [Ticket, 'Smart tickets', 'Unanswered questions reach a human, with tracking.', 'from-teal-400 to-emerald-500'],
  [MessagesSquare, 'Chat history', 'Find and save earlier conversations.', 'from-sky-400 to-indigo-500'],
  [Star, 'Feedback center', 'Rate answers and report wrong ones.', 'from-fuchsia-500 to-violet-600'],
]
const spots = [['top-6 -left-2', 0.5], ['bottom-24 -right-2', 1.1], ['bottom-2 left-4', 1.7]]

export default function Landing() {
  const { user } = useAuth()
  const { service } = useService()
  return (
    <div className="mx-auto max-w-6xl px-4 py-5">
      <nav className="glass flex items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Logo />
        <div className="flex gap-2">
          {user ? <Link to="/dashboard" className="btn-primary">My dashboard</Link> : <>
            <Link to="/login" className="btn-soft !px-4">Sign in</Link>
            <Link to="/register" className="btn-primary !px-4">Join</Link>
          </>}
        </div>
      </nav>

      <header className="grid items-center gap-8 py-14 lg:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-bold text-grape shadow"><Sparkles size={14} />Intelligent multi-service agent</span>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] font-bold sm:text-6xl">Ask anything.<br /><span className="gradient-text italic">Lumi lights the way.</span></h1>
          <p className="mt-5 max-w-lg text-lg text-muted">One friendly assistant for university services and IT support, with a human ready when you need one.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={user ? '/dashboard' : '/choose-service'} className="btn-primary !px-8 !py-4">Get started <ArrowRight size={17} /></Link>
            {!user && <Link to="/login" className="btn-soft !px-8 !py-4">I have an account</Link>}
          </div>
        </Reveal>
        <div className="relative mx-auto grid h-96 w-full max-w-md place-items-center">
          {[320, 250].map((s, i) => (
            <motion.div key={s} className="absolute rounded-full border-2 border-dashed border-violet-300/70" style={{ width: s, height: s }}
              animate={{ rotate: i ? -360 : 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}>
              <span className="absolute -top-2 left-1/2 h-4 w-4 rounded-full bg-gradient-to-br from-rose to-peach" />
            </motion.div>
          ))}
          <Mascot size={230} />
          {spots.map(([pos, delay], i) => (
            <motion.span key={pos} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, type: 'spring' }}
              className={`glass absolute !rounded-2xl px-4 py-3 text-xs font-bold ${pos}`}>{service.questions[i]}</motion.span>
          ))}
        </div>
      </header>

      <div className="pb-6 text-center"><Link to="/welcome" className="text-sm font-bold text-grape hover:underline">Replay the intro</Link></div>

      <section className="grid gap-4 pb-12 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(([Icon, title, text, color, ready], i) => (
          <Reveal key={title} delay={i * 0.08}>
            <motion.article whileHover={{ y: -8 }} className="glass h-full p-6">
              <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${color}`}><Icon /></span>
              <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
              {!ready && <p className="mt-3 text-[11px] font-extrabold tracking-widest text-violet-400 uppercase">Coming soon</p>}
            </motion.article>
          </Reveal>
        ))}
      </section>
    </div>
  )
}
