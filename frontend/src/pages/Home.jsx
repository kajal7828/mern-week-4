import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api.js'
import ProductCard from '../components/ProductCard.jsx'
import { demoProducts } from '../data/demoProducts.js'

export default function Home() {
  const [products, setProducts] = useState(demoProducts.slice(0, 4))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/products')
      .then(({ data }) => setProducts(data.products?.slice(0, 4) || demoProducts.slice(0, 4)))
      .catch(() => setProducts(demoProducts.slice(0, 4)))
      .finally(() => setLoading(false))
  }, [])

  const categories = [
    ['Electronics', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=700&q=80'],
    ['Fashion', 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=80'],
    ['Accessories', 'https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=700&q=80'],
    ['Home', 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=700&q=80'],
  ]

  return (
    <main>
      <section className="hero">
        <div>
          <span className="eyebrow">Modern shopping, simplified</span>
          <h1>Discover products you'll love.</h1>
          <p>Shop quality essentials across electronics, fashion, accessories, and home.</p>
          <div className="hero-actions"><Link className="hero-button" to="/products">Shop Now</Link><Link className="outline-button" to="/products">Explore Deals</Link></div>
        </div>
        <div className="hero-art"><span>ShopSphere</span></div>
      </section>

      <section className="section category-section">
        <div className="section-heading"><div><span className="eyebrow">Shop by</span><h2>Popular Categories</h2></div></div>
        <div className="category-grid">{categories.map(([name, image]) => <Link className="category-card" to="/products" key={name}><img src={image} alt={name} /><span>{name}</span></Link>)}</div>
      </section>

      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">Top picks</span><h2>Featured Products</h2></div><Link to="/products">View all</Link></div>
        {loading ? <div className="page-loader">Loading products...</div> : <div className="product-grid">{products.map((product) => <ProductCard key={product._id} product={product} />)}</div>}
      </section>

      <section className="benefits"><article><strong>Free Shipping</strong><span>On orders above ₹999</span></article><article><strong>Secure Payment</strong><span>100% protected checkout</span></article><article><strong>Easy Returns</strong><span>7-day hassle-free returns</span></article><article><strong>24×7 Support</strong><span>We're always here to help</span></article></section>
    </main>
  )
}