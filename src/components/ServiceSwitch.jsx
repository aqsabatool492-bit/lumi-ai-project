import { motion } from 'framer-motion'
import { SERVICES } from '../config/services'
import { useService } from '../context/ServiceContext'

export default function ServiceSwitch() {
  const { id, choose } = useService()
  return (
    <div role="radiogroup" aria-label="Switch service" className="flex rounded-full bg-violet-100/80 p-1">
      {Object.entries(SERVICES).map(([key, s]) => {
        const Icon = s.icon
        return (
          <button key={key} role="radio" aria-checked={id === key} onClick={() => id !== key && choose(key)} className={`relative flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold ${id === key ? 'text-white' : 'text-muted'}`}>
            {id === key && <motion.span layoutId="service-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-grape to-rose" />}
            <Icon size={15} className="relative" /><span className="relative hidden sm:inline">{s.short}</span><span className="sr-only sm:hidden">{s.short}</span>
          </button>
        )
      })}
    </div>
  )
}
