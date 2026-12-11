import { useCart } from '../../context/CartContext.jsx'

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <article className="cart-item">
      <div className="cart-image">{item.image ? <img src={item.image} alt={item.name} /> : <span>{item.name.charAt(0)}</span>}</div>
      <div className="cart-item-info"><h3>{item.name}</h3><strong>₹{Number(item.price).toLocaleString('en-IN')}</strong></div>
      <div className="quantity-row compact">
        <button onClick={() => updateQuantity(item.product, item.quantity - 1)}>−</button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.product, item.quantity + 1)}>+</button>
      </div>
      <strong className="cart-line-total">₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
      <button className="remove-button" onClick={() => removeFromCart(item.product)}>Remove</button>
    </article>
  )
}