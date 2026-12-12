import { Link } from 'react-router-dom'
import Mascot from '../components/Mascot'

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <Mascot size={170} />
        <h1 className="gradient-text font-display text-7xl font-bold">404</h1>
        <p className="mb-6 text-muted">Lumi could not find that page.</p>
        <Link to="/" className="btn-primary">Take me home</Link>
      </div>
    </main>
  )
}
