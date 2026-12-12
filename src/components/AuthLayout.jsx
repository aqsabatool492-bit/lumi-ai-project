import { Link } from 'react-router-dom'
import { BellRing, MessagesSquare, Ticket, Repeat } from 'lucide-react'
import { useService } from '../context/ServiceContext'
import Mascot from './Mascot'
import { Logo, Reveal } from './ui'

export default function AuthLayout({ title, subtitle, shy, children }) {
  const { service } = useService()
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-4 py-8">
      <Reveal className="glass grid w-full overflow-hidden lg:grid-cols-[1fr_1.1fr]">
        <aside className={`relative hidden flex-col items-center justify-center gap-6 overflow-hidden bg-gradient-to-br ${service.gradient} p-10 text-center text-white lg:flex`}>
          <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full border-[26px] border-white/15" />
          <div className="absolute -bottom-20 -left-12 h-64 w-64 rounded-full bg-white/10" />
          <div className="relative rounded-full bg-white/25 p-6"><Mascot size={190} shy={shy} /></div>
          <h2 className="relative font-display text-3xl font-bold">{service.name}</h2>
          <p className="relative -mt-4 text-sm font-medium">{service.pitch}</p>
          <div className="relative flex flex-wrap justify-center gap-2 text-xs font-bold">
            {[[MessagesSquare, 'Smart chat'], [Ticket, 'Ticket tracking'], [BellRing, 'Activity log']].map(([Icon, text]) => (
              <span key={text} className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-2"><Icon size={14} />{text}</span>
            ))}
          </div>
        </aside>
        <section className="p-6 sm:p-10">
          <div className="flex items-center justify-between gap-2">
            <Logo />
            <Link to="/choose-service" className="flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-2 text-xs font-bold text-grape hover:bg-violet-100"><Repeat size={13} />{service.short}</Link>
          </div>
          <h1 className="mt-6 font-display text-3xl font-bold">{title}</h1>
          <p className="mt-1 mb-6 text-sm text-muted">{subtitle}</p>
          {children}
        </section>
      </Reveal>
    </main>
  )
}
