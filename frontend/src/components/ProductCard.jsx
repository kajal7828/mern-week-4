import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0

  return (
    <article className="product-card">
      <Link className="product-image" to={`/products/${product._id}`}>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        {product.image ? <img src={product.image} alt={product.name} /> : <span className="image-placeholder">{product.name.charAt(0)}</span>}
        {discount > 0 && <span className="discount-badge">-{discount}%</span>}
      </Link>
      <div className="product-card-body">
        <span className="category">{product.category}</span>
        <Link to={`/products/${product._id}`}><h3>{product.name}</h3></Link>
        <div className="rating-row"><span>★★★★★</span><b>{product.rating || '4.5'}</b><small>({product.reviews || 0})</small></div>
        <p>{product.description}</p>
        <div className="product-card-footer">
          <div className="price-block"><strong>₹{Number(product.price).toLocaleString('en-IN')}</strong>{product.oldPrice > product.price && <del>₹{Number(product.oldPrice).toLocaleString('en-IN')}</del>}</div>
          <button disabled={product.stock < 1} onClick={() => addToCart(product)}>{product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}</button>
        </div>
      </div>
    </article>
  )
}