import { Check, Circle } from 'lucide-react'
import { passwordRules } from './validation'

export default function Strength({ value }) {
  const score = passwordRules.filter(([, t]) => t(value)).length
  return (
    <div>
      <div className="mb-2 flex gap-1.5">
        {[1, 2, 3, 4].map((n) => (
          <span key={n} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${n <= score ? ['bg-rose-400', 'bg-orange-400', 'bg-violet-400', 'bg-teal-500'][score - 1] : 'bg-violet-100'}`} />
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
        {passwordRules.map(([label, test]) => (
          <li key={label} className={`flex items-center gap-1 ${test(value) ? 'font-bold text-teal-700' : ''}`}>
            {test(value) ? <Check size={12} /> : <Circle size={9} />}{label}
          </li>
        ))}
      </ul>
    </div>
  )
}
