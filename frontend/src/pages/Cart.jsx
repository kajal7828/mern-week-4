import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import CartItem from '../components/cart/CartItem.jsx'

export default function Cart() {
  const { items, total, clearCart } = useCart()

  if (!items.length) {
    return <main className="empty-state"><h1>Your cart is empty</h1><p>Add products to begin shopping.</p><Link className="hero-button" to="/products">Browse Products</Link></main>
  }

  return (
    <main className="section cart-page">
      <div className="section-heading"><div><span className="eyebrow">Shopping cart</span><h1>Your Cart</h1></div><button className="text-button" onClick={clearCart}>Clear cart</button></div>
      <div className="cart-layout">
        <div className="cart-list">{items.map((item) => <CartItem key={item.product} item={item} />)}</div>
        <aside className="order-summary"><h2>Order Summary</h2><div><span>Subtotal</span><strong>₹{total.toLocaleString('en-IN')}</strong></div><div><span>Shipping</span><strong>Free</strong></div><hr /><div className="summary-total"><span>Total</span><strong>₹{total.toLocaleString('en-IN')}</strong></div><Link className="checkout-button" to="/checkout">Proceed to Checkout</Link></aside>
      </div>
    </main>
  )
}