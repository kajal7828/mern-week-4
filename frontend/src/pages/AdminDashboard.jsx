import { useEffect, useState } from 'react'
import api from '../services/api.js'

const emptyProduct = { name: '', description: '', price: '', category: '', image: '', stock: 0 }

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [activeTab, setActiveTab] = useState('overview')
  const [form, setForm] = useState(emptyProduct)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')

  const loadAdminData = async () => {
    const [dashboard, userResponse, productResponse, orderResponse] = await Promise.all([
      api.get('/admin/dashboard'),
      api.get('/admin/users'),
      api.get('/admin/products'),
      api.get('/admin/orders'),
    ])
    setStats(dashboard.data.stats)
    setUsers(userResponse.data.users)
    setProducts(productResponse.data.products)
    setOrders(orderResponse.data.orders)
  }

  useEffect(() => {
    loadAdminData().catch((error) => setMessage(error.response?.data?.message || 'Unable to load admin data'))
  }, [])

  const submitProduct = async (event) => {
    event.preventDefault()
    try {
      const payload = { ...form, price: Number(form.price), stock: Number(form.stock) }
      if (editingId) await api.put(`/admin/products/${editingId}`, payload)
      else await api.post('/admin/products', payload)
      setForm(emptyProduct)
      setEditingId(null)
      setMessage(editingId ? 'Product updated' : 'Product created')
      await loadAdminData()
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to save product')
    }
  }

  const editProduct = (product) => {
    setEditingId(product._id)
    setForm({ name: product.name, description: product.description, price: product.price, category: product.category, image: product.image || '', stock: product.stock })
    setActiveTab('products')
  }

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return
    await api.delete(`/admin/products/${id}`)
    setMessage('Product deleted')
    await loadAdminData()
  }

  const updateOrderStatus = async (id, status) => {
    await api.put(`/admin/orders/${id}/status`, { status })
    setMessage('Order status updated')
    await loadAdminData()
  }

  return (
    <main className="admin-layout">
      <aside className="admin-sidebar">
        <h2>ShopSphere Admin</h2>
        {['overview', 'products', 'orders', 'users'].map((tab) => (
          <button key={tab} className={activeTab === tab ? 'active' : ''} onClick={() => setActiveTab(tab)}>
            {tab[0].toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </aside>

      <section className="admin-content">
        {message && <p className="admin-message">{message}</p>}

        {activeTab === 'overview' && (
          <>
            <h1>Dashboard Overview</h1>
            <div className="stats-grid">
              <article><span>Users</span><strong>{stats?.totalUsers ?? 0}</strong></article>
              <article><span>Products</span><strong>{stats?.totalProducts ?? 0}</strong></article>
              <article><span>Orders</span><strong>{stats?.totalOrders ?? 0}</strong></article>
              <article><span>Sales</span><strong>₹{stats?.totalSales?.toLocaleString('en-IN') ?? 0}</strong></article>
            </div>
          </>
        )}

        {activeTab === 'products' && (
          <>
            <h1>Manage Products</h1>
            <form className="product-form" onSubmit={submitProduct}>
              {['name', 'category', 'image'].map((field) => (
                <input key={field} placeholder={field[0].toUpperCase() + field.slice(1)} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} required={field !== 'image'} />
              ))}
              <input type="number" min="0" step="0.01" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
              <input type="number" min="0" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
              <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
              <button type="submit">{editingId ? 'Update Product' : 'Add Product'}</button>
              {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyProduct) }}>Cancel</button>}
            </form>
            <div className="admin-table-wrap">
              <table>
                <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
                <tbody>{products.map((product) => (
                  <tr key={product._id}><td>{product.name}</td><td>{product.category}</td><td>₹{product.price}</td><td>{product.stock}</td><td><button onClick={() => editProduct(product)}>Edit</button><button onClick={() => deleteProduct(product._id)}>Delete</button></td></tr>
                ))}</tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'orders' && (
          <>
            <h1>Manage Orders</h1>
            <div className="admin-table-wrap">
              <table>
                <thead><tr><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>{orders.map((order) => (
                  <tr key={order._id}><td>{order.user?.name || 'Unknown'}<br /><small>{order.user?.email}</small></td><td>₹{order.totalAmount}</td><td><select value={order.status} onChange={(e) => updateOrderStatus(order._id, e.target.value)}>{['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((status) => <option key={status}>{status}</option>)}</select></td><td>{new Date(order.createdAt).toLocaleDateString()}</td></tr>
                ))}</tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'users' && (
          <>
            <h1>Users</h1>
            <div className="admin-table-wrap">
              <table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
                <tbody>{users.map((user) => <tr key={user._id}><td>{user.name}</td><td>{user.email}</td><td>{user.role}</td><td>{new Date(user.createdAt).toLocaleDateString()}</td></tr>)}</tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </main>
  )
}
