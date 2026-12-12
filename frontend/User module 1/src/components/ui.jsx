import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, Check, AlertCircle, Sparkles, Loader2 } from 'lucide-react'

export const Logo = ({ to = '/' }) => (
  <Link to={to} className="flex items-center gap-2 font-display text-2xl font-bold">
    <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-grape to-rose text-white shadow-lg shadow-pink-300/60"><Sparkles size={20} /></span>
    Lumi
  </Link>
)

export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.45, ease: 'easeOut' }}>
    {children}
  </motion.div>
)

export function Field({ label, icon: Icon, error, type = 'text', options, ...props }) {
  const id = useId()
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold tracking-wide text-muted">{label}</label>
      <div className="relative">
        {Icon && <Icon size={17} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-violet-400" />}
        {options ? (
          <select id={id} className="field" {...props}>
            {options.map((o) => <option key={o} value={o}>{o || 'Select…'}</option>)}
          </select>
        ) : (
          <input id={id} type={isPassword && show ? 'text' : type} aria-invalid={!!error} className={`field ${error ? 'border-rose-400' : ''} ${isPassword ? 'pr-12' : ''}`} {...props} />
        )}
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer text-muted">
            {show ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-xs font-semibold text-rose-600">{error}</p>}
    </div>
  )
}

export const Submit = ({ busy, children, className = '' }) => (
  <button type="submit" disabled={busy} className={`btn-primary ${className}`}>
    {busy && <Loader2 size={16} className="animate-spin" />}{children}
  </button>
)

export const Notice = ({ message, ok }) => (
  <AnimatePresence>
    {message && (
      <motion.p role="status" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
        className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold ${ok ? 'bg-teal-50 text-teal-700' : 'bg-rose-50 text-rose-700'}`}>
        {ok ? <Check size={16} /> : <AlertCircle size={16} />}{message}
      </motion.p>
    )}
  </AnimatePresence>
)
