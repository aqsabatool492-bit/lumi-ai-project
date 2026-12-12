import { useMemo } from 'react'
import { Heart, Sparkle, Flower2, MessageCircle, Star } from 'lucide-react'

const ICONS = [Sparkle, Heart, Flower2, MessageCircle, Star]
const COLORS = ['#a78bfa', '#f472b6', '#fdba74', '#5eead4']

export default function Background() {
  const petals = useMemo(() => Array.from({ length: 18 }, (_, i) => ({
    Icon: ICONS[i % ICONS.length],
    style: { left: `${(i * 57) % 100}%`, animationDuration: `${14 + ((i * 7) % 16)}s`, animationDelay: `-${(i * 5) % 23}s`, color: COLORS[i % COLORS.length] },
    size: 12 + ((i * 5) % 16),
  })), [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="blob -top-32 -left-24 h-[34rem] w-[34rem] bg-violet-300" />
      <div className="blob top-1/4 -right-32 h-[30rem] w-[30rem] bg-pink-300" style={{ animationDelay: '-6s' }} />
      <div className="blob -bottom-40 left-1/4 h-[32rem] w-[32rem] bg-orange-200" style={{ animationDelay: '-11s' }} />
      <div className="blob top-1/2 left-1/2 h-80 w-80 bg-teal-200" style={{ animationDelay: '-3s' }} />
      {petals.map(({ Icon, style, size }, i) => <Icon key={i} className="petal" style={style} size={size} />)}
    </div>
  )
}
