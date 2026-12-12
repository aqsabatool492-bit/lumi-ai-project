import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { MessageCircleQuestion, CircleCheck, Ticket, Bookmark, UserRound, History, ArrowRight } from 'lucide-react'
import Mascot from '../components/Mascot'
import { Reveal } from '../components/ui'
import { completion } from '../components/profileCompletion'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import { useService } from '../context/ServiceContext'
import GettingStarted from '../components/GettingStarted'

// Sample figures until the chatbot and ticket modules supply real ones.
const week = [['Mon', 3], ['Tue', 6], ['Wed', 4], ['Thu', 9], ['Fri', 7], ['Sat', 2], ['Sun', 5]].map(([day, questions]) => ({ day, questions }))
const stats = [
  [36, MessageCircleQuestion, 'from-violet-500 to-fuchsia-500'],
  [31, CircleCheck, 'from-teal-400 to-emerald-500'],
  [2, Ticket, 'from-orange-400 to-rose-400'],
  [8, Bookmark, 'from-pink-500 to-rose-400'],
]
const Sample = () => <span className="rounded-full bg-violet-100 px-3 py-1 text-[11px] font-bold text-grape">Sample data</span>

export default function Dashboard() {
  const { user } = useAuth()
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const { id, service } = useService()
  const percent = completion(user, id)
  const activity = api.activity(user.id).slice(0, 4)

  return (
    <div className="space-y-5">
      <Reveal>
        <section className={`relative flex items-center overflow-hidden rounded-3xl bg-gradient-to-r ${service.gradient} p-6 text-white shadow-xl shadow-pink-300/50 sm:p-8`}>
          <div className="absolute -top-20 right-24 h-64 w-64 rounded-full border-[30px] border-white/10" />
          <div className="relative">
            <h1 className="font-display text-3xl font-bold sm:text-4xl">{greeting}, {user.name.split(' ')[0]} 🌸</h1>
            <p className="mt-2 max-w-md text-sm font-medium">{service.welcome}</p>
            <Link to="/profile" className="btn mt-5 bg-white text-grape hover:scale-105">Manage profile <ArrowRight size={16} /></Link>
          </div>
          <Mascot size={150} className="relative ml-auto hidden sm:block" />
        </section>
      </Reveal>

      <GettingStarted percent={percent} />

      <section className="glass p-5">
        <h2 className="font-display text-xl font-bold">What you can ask about</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {service.topics.map(([label, Icon], i) => (
            <motion.div key={id + label} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07 }} whileHover={{ y: -4 }} className="flex flex-col items-center gap-2 rounded-2xl bg-white/80 p-4 text-sm font-bold">
              <span className={`grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br text-white ${service.gradient}`}><Icon size={21} /></span>{label}
            </motion.div>
          ))}
        </div>
      </section>

      <div className="flex justify-end"><Sample /></div>
      <section className="!mt-2 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map(([value, Icon, color], i) => {
          const label = service.stats[i]
          return (
          <Reveal key={label} delay={i * 0.07}>
            <motion.div whileHover={{ y: -5 }} className="glass p-5">
              <span className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br text-white ${color}`}><Icon size={20} /></span>
              <p className="mt-3 font-display text-3xl font-bold">{value}</p>
              <p className="text-xs font-bold text-muted">{label}</p>
            </motion.div>
          </Reveal>
          )
        })}
      </section>

      <section className="grid gap-5 xl:grid-cols-3">
        <div className="glass p-5 xl:col-span-2">
          <div className="flex items-center justify-between"><h2 className="font-display text-xl font-bold">Your week</h2><Sample /></div>
          <div className="mt-4 h-64">
            <ResponsiveContainer>
              <AreaChart data={week} margin={{ left: -28, right: 8, top: 8 }}>
                <defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ec4899" stopOpacity={0.45} /><stop offset="1" stopColor="#a78bfa" stopOpacity={0.03} /></linearGradient></defs>
                <CartesianGrid vertical={false} stroke="#ede9fe" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: 14, border: 'none', boxShadow: '0 8px 24px #7c3aed33' }} />
                <Area type="monotone" dataKey="questions" name="Questions" stroke="#7c3aed" strokeWidth={3} fill="url(#fill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass flex flex-col items-center p-5 text-center">
          <h2 className="font-display text-xl font-bold">Profile strength</h2>
          <div className="relative my-4 grid place-items-center">
            <svg width="150" height="150" viewBox="0 0 120 120" className="-rotate-90">
              <circle cx="60" cy="60" r="50" fill="none" stroke="#ede9fe" strokeWidth="12" />
              <motion.circle cx="60" cy="60" r="50" fill="none" stroke="#ec4899" strokeWidth="12" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: percent / 100 }} transition={{ duration: 1.2 }} />
            </svg>
            <b className="absolute font-display text-3xl">{percent}%</b>
          </div>
          <p className="mb-4 text-sm text-muted">{percent === 100 ? 'Your profile is complete. Lovely!' : 'Add the missing details to complete it.'}</p>
          <Link to="/profile" className="btn-soft">{percent === 100 ? 'View profile' : 'Complete it'}</Link>
        </div>
      </section>

      <section className="glass p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">Recent activity</h2>
          <Link to="/activity" className="text-sm font-bold text-grape hover:underline">See all</Link>
        </div>
        {activity.length === 0 && <p className="mt-3 text-sm text-muted">Nothing yet. Your sign-ins and changes will appear here.</p>}
        <ul className="mt-3 divide-y divide-violet-100">
          {activity.map((a) => (
            <li key={a.id} className="flex items-center gap-3 py-3 text-sm">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-violet-100 text-grape">{a.type === 'profile' ? <UserRound size={16} /> : <History size={16} />}</span>
              <b>{a.text}</b><time className="ml-auto text-right text-xs text-muted">{new Date(a.at).toLocaleString()}</time>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
