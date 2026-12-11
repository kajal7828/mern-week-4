import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { itemCount } = useCart()

  return (
    <header className="top-nav">
      <Link className="brand" to="/"><span>Shop</span>Sphere</Link>
      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        {user && <NavLink to="/orders">Orders</NavLink>}
        {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
      </nav>
      <div className="nav-actions">
        <Link className="cart-link" to="/cart" aria-label="Shopping cart">Cart <span>{itemCount}</span></Link>
        {user ? (
          <>
            <Link className="profile-link" to="/profile">{user.name}</Link>
            <button className="nav-button" onClick={logout}>Logout</button>
          </>
        ) : (
          <><Link className="nav-button" to="/login">Login</Link><Link className="nav-button primary" to="/register">Register</Link></>
        )}
      </div>
    </header>
  )
}