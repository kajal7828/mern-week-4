import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const signOut = () => { logout(); navigate('/') }

  return (
    <main className="section">
      <div className="profile-card">
        <div className="profile-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
        <div><span className="eyebrow">My account</span><h1>{user?.name}</h1><p>{user?.email}</p><span className="role-badge">{user?.role}</span></div>
        <div className="profile-actions"><Link className="hero-button" to="/orders">View Orders</Link><button className="danger-button" onClick={signOut}>Logout</button></div>
      </div>
    </main>
  )
}