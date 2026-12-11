import { useEffect, useMemo, useState } from 'react'
import api from '../services/api.js'
import ProductCard from '../components/ProductCard.jsx'
import { demoProducts } from '../data/demoProducts.js'

export default function Products() {
  const [products, setProducts] = useState(demoProducts)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('latest')

  useEffect(() => {
    api.get('/products', { params: { search, category, sort } })
      .then(({ data }) => setProducts(data.products?.length ? data.products : demoProducts))
      .catch(() => setProducts(demoProducts))
      .finally(() => setLoading(false))
  }, [search, category, sort])

  const categories = useMemo(() => ['all', ...new Set(demoProducts.map((item) => item.category))], [])
  const visibleProducts = useMemo(() => {
    let result = products.filter((item) => (category === 'all' || item.category === category) && item.name.toLowerCase().includes(search.toLowerCase()))
    if (sort === 'price_asc') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'price_desc') result = [...result].sort((a, b) => b.price - a.price)
    return result
  }, [products, search, category, sort])

  return (
    <main className="section product-page">
      <div className="section-heading"><div><span className="eyebrow">Our catalog</span><h1>All Products</h1></div></div>
      <div className="filters">
        <input type="search" placeholder="Search products..." value={search} onChange={(event) => setSearch(event.target.value)} />
        <select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item} value={item}>{item === 'all' ? 'All categories' : item}</option>)}</select>
        <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="latest">Latest</option><option value="price_asc">Price: Low to High</option><option value="price_desc">Price: High to Low</option></select>
      </div>
      {loading ? <div className="page-loader">Loading products...</div> : visibleProducts.length === 0 ? (
        <div className="empty-state"><h2>No products found</h2><p>Try another search or category.</p></div>
      ) : <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product._id} product={product} />)}</div>}
    </main>
  )
}