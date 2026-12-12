import { useState } from 'react'
import { motion } from 'framer-motion'
import { LogIn, UserRound, ShieldCheck, Sparkles, Search } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

const TYPES = { all: ['All'], login: ['Sign-ins', LogIn, 'bg-violet-100 text-grape'], profile: ['Profile', UserRound, 'bg-pink-100 text-rose'], security: ['Security', ShieldCheck, 'bg-teal-100 text-teal-700'], account: ['Account', Sparkles, 'bg-orange-100 text-orange-600'] }

export default function Activity() {
  const { user } = useAuth()
  const [type, setType] = useState('all')
  const [query, setQuery] = useState('')
  const items = api.activity(user.id).filter((a) => (type === 'all' || a.type === type) && a.text.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="space-y-5">
      <div><h1 className="font-display text-3xl font-bold">Account <span className="gradient-text">activity</span></h1><p className="text-sm text-muted">Every sign-in and change on your account.</p></div>
      <div className="glass flex flex-wrap items-center gap-2 p-4">
        {Object.entries(TYPES).map(([key, [label]]) => (
          <button key={key} onClick={() => setType(key)} aria-pressed={type === key}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${type === key ? 'bg-gradient-to-r from-grape to-rose text-white' : 'bg-white text-muted hover:text-grape'}`}>{label}</button>
        ))}
        <div className="relative ml-auto w-full sm:w-64">
          <Search size={16} className="absolute top-1/2 left-4 -translate-y-1/2 text-violet-400" />
          <input className="field" placeholder="Search activity" aria-label="Search activity" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>
      {items.length === 0 && <p className="glass p-8 text-center text-sm text-muted">No activity matches.</p>}
      <ol className="space-y-3">
        {items.map((a, i) => {
          const [label, Icon, color] = TYPES[a.type]
          return (
            <motion.li key={a.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: Math.min(i * 0.05, 0.4) }} className="glass flex items-center gap-4 p-4">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${color}`}><Icon size={19} /></span>
              <div><p className="text-sm font-bold">{a.text}</p><p className="text-xs text-muted">{label} · {new Date(a.at).toLocaleString()}</p></div>
            </motion.li>
          )
        })}
      </ol>
    </div>
  )
}
