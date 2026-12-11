import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api.js'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/orders/my-orders')
      .then(({ data }) => setOrders(data.orders))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load orders'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="page-loader">Loading orders...</div>

  return (
    <main className="section">
      <div className="section-heading"><div><span className="eyebrow">Purchase history</span><h1>My Orders</h1></div></div>
      {error && <p className="form-error">{error}</p>}
      {!orders.length ? <div className="empty-state"><h2>No orders yet</h2><Link className="hero-button" to="/products">Start Shopping</Link></div> : (
        <div className="orders-list">{orders.map((order) => (
          <article className="order-card" key={order._id}>
            <header><div><span>Order</span><strong>#{order._id.slice(-8).toUpperCase()}</strong></div><span className={`status ${order.status}`}>{order.status}</span></header>
            <div className="order-items">{order.items.map((item) => <div key={item.product}><span>{item.name} × {item.quantity}</span><strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong></div>)}</div>
            <footer><span>{new Date(order.createdAt).toLocaleString()}</span><strong>Total: ₹{order.totalAmount.toLocaleString('en-IN')}</strong></footer>
          </article>
        ))}</div>
      )}
    </main>
  )
}