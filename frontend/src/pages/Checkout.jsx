import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api.js'
import { useCart } from '../context/CartContext.jsx'

export default function Checkout() {
  const { items, total, clearCart } = useCart()
  const navigate = useNavigate()
  const [address, setAddress] = useState({ fullName: '', phone: '', address: '', city: '', postalCode: '', country: 'India' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event) => {
    event.preventDefault(); setError(''); setLoading(true)
    try {
      await api.post('/orders', { items: items.map((item) => ({ product: item.product, quantity: item.quantity })), shippingAddress: address })
      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to place order')
    } finally { setLoading(false) }
  }

  if (!items.length) return <main className="empty-state"><h1>No items to checkout</h1></main>

  return (
    <main className="section checkout-page">
      <div><span className="eyebrow">Secure checkout</span><h1>Delivery Details</h1></div>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={submit}>
          {error && <p className="form-error">{error}</p>}
          {[
            ['fullName', 'Full Name'], ['phone', 'Phone'], ['address', 'Street Address'], ['city', 'City'], ['postalCode', 'Postal Code'], ['country', 'Country'],
          ].map(([key, label]) => <label key={key}>{label}<input value={address[key]} onChange={(e) => setAddress({ ...address, [key]: e.target.value })} required /></label>)}
          <button className="checkout-button" disabled={loading}>{loading ? 'Placing Order...' : `Place Order • ₹${total.toLocaleString('en-IN')}`}</button>
        </form>
        <aside className="order-summary"><h2>Items</h2>{items.map((item) => <div key={item.product}><span>{item.name} × {item.quantity}</span><strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong></div>)}<hr /><div className="summary-total"><span>Total</span><strong>₹{total.toLocaleString('en-IN')}</strong></div></aside>
      </div>
    </main>
  )
}