import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../services/api.js'
import { useCart } from '../context/CartContext.jsx'
import { demoProducts } from '../data/demoProducts.js'

export default function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(demoProducts.find((item) => item._id === id) || null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(!demoProducts.some((item) => item._id === id))
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    const demo = demoProducts.find((item) => item._id === id)
    if (demo) { setProduct(demo); setLoading(false); return }

    api.get(`/products/${id}`)
      .then(({ data }) => setProduct(data.product))
      .catch((error) => setError(error.response?.data?.message || 'Product not found'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="page-loader">Loading product...</div>
  if (error || !product) return <div className="empty-state"><h1>Product unavailable</h1><p>{error}</p><Link to="/products">Back to products</Link></div>

  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0

  return (
    <main className="section">
      <Link className="back-link" to="/products">← Back to products</Link>
      <div className="detail-layout">
        <div className="detail-image">{product.image ? <img src={product.image} alt={product.name} /> : <span>{product.name.charAt(0)}</span>}{discount > 0 && <span className="detail-discount">-{discount}%</span>}</div>
        <div className="detail-info">
          <span className="category">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="detail-rating"><span>★★★★★</span><b>{product.rating || '4.5'}</b><small>{product.reviews ? `${product.reviews} reviews` : 'Verified reviews'}</small></div>
          <div className="detail-price-row"><strong className="detail-price">₹{Number(product.price).toLocaleString('en-IN')}</strong>{product.oldPrice > product.price && <del>₹{Number(product.oldPrice).toLocaleString('en-IN')}</del>}<span>Save ₹{(product.oldPrice - product.price).toLocaleString('en-IN')}</span></div>
          <p>{product.description}</p>
          <ul className="feature-list"><li>Premium quality product</li><li>Fast and secure delivery</li><li>7-day easy replacement</li><li>Secure payment</li></ul>
          <p className={product.stock > 0 ? 'stock in' : 'stock out'}>{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
          <div className="quantity-row"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button><span>{quantity}</span><button onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))}>+</button><button className="add-large" disabled={product.stock < 1} onClick={() => addToCart(product, quantity)}>Add to Cart</button></div>
        </div>
      </div>
    </main>
  )
}