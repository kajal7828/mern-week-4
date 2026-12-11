import { Link } from 'react-router-dom'

export default function NotFound() {
  return <main className="empty-state"><h1>404</h1><h2>Page not found</h2><p>The page you requested doesn't exist.</p><Link className="hero-button" to="/">Go Home</Link></main>
}