import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { LayoutDashboard, UserRound, History, LogOut, Menu, X, Bot, Compass, Ticket, MessagesSquare, Star, Lock } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { Logo } from './ui'
import { useService } from '../context/ServiceContext'
import ServiceSwitch from './ServiceSwitch'

const links = [
  ['/dashboard', 'Dashboard', LayoutDashboard],
  ['/profile', 'My Profile', UserRound],
  ['/activity', 'Account Activity', History],
]

function Sidebar({ onNavigate }) {
  const { logout } = useAuth()
  const { service } = useService()
  // These become real links as each module is built.
  const upcoming = [[service.modules.assistant, Bot], [service.modules.discover, Compass], [service.modules.tickets, Ticket], ['Chat History', MessagesSquare], ['Feedback', Star]]
  const navigate = useNavigate()
  return (
    <div className="flex h-full flex-col gap-1">
      <div className="mb-5 px-2"><Logo to="/dashboard" /></div>
      {links.map(([to, label, Icon]) => (
        <NavLink key={to} to={to} onClick={onNavigate}
          className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${isActive ? 'bg-gradient-to-r from-grape to-rose text-white shadow-lg shadow-pink-300/50' : 'text-muted hover:translate-x-1 hover:bg-white'}`}>
          <Icon size={18} />{label}
        </NavLink>
      ))}
      <p className="mt-4 mb-1 px-4 text-[11px] font-extrabold tracking-widest text-violet-400 uppercase">Coming next</p>
      {upcoming.map(([label, Icon]) => (
        <span key={label} className="flex items-center gap-3 px-4 py-2 text-sm font-semibold text-muted/60"><Icon size={17} />{label}<Lock size={12} className="ml-auto" /></span>
      ))}
      <button onClick={() => { navigate('/'); logout() }} className="mt-auto flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-rose-600 hover:bg-rose-50">
        <LogOut size={18} />Sign out
      </button>
    </div>
  )
}

export default function AppLayout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { user } = useAuth()
  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <div className="mx-auto flex max-w-[1400px] gap-5 p-3 sm:p-5">
      <aside className="glass sticky top-5 hidden h-[calc(100vh-2.5rem)] w-64 shrink-0 overflow-y-auto p-4 lg:block"><Sidebar /></aside>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-40 bg-ink/30 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.aside className="h-full w-72 overflow-y-auto bg-white p-4 shadow-2xl" initial={{ x: -290 }} animate={{ x: 0 }} exit={{ x: -290 }} onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="float-right cursor-pointer p-2"><X size={20} /></button>
              <Sidebar onNavigate={() => setOpen(false)} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="min-w-0 flex-1">
        <header className="glass mb-5 flex items-center gap-3 px-4 py-3">
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="cursor-pointer p-1 lg:hidden"><Menu /></button>
          <p className="hidden text-sm font-semibold text-muted md:block">{new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <ServiceSwitch />
          <NavLink to="/profile" className="ml-auto flex items-center gap-3">
            <span className="hidden text-right sm:block"><b className="block text-sm">{user.name}</b><span className="text-xs text-muted">{user.userCode}</span></span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-rose to-peach font-extrabold text-white ring-4 ring-white">{user.name[0].toUpperCase()}</span>
          </NavLink>
        </header>
        <motion.main key={pathname} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="pb-8"><Outlet /></motion.main>
      </div>
    </div>
  )
}
