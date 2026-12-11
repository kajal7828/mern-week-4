import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import Product from '../models/Product.js'
import User from '../models/User.js'

const sampleProducts = [
  { name: 'Sony Wireless Headphones', description: 'Noise-canceling wireless headphones with immersive sound and 30-hour battery life.', price: 2999, oldPrice: 3999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85', stock: 25, rating: 4.8, reviews: 234, badge: 'Bestseller', featured: true },
  { name: 'Modern Smart Watch', description: 'Track fitness, heart rate and notifications with an elegant AMOLED display.', price: 4499, oldPrice: 5999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85', stock: 18, rating: 4.7, reviews: 189, badge: '20% OFF', featured: true },
  { name: 'Classic Red Sneakers', description: 'Lightweight everyday sneakers with breathable cushioning and a bold finish.', price: 2499, oldPrice: 3199, category: 'Fashion', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85', stock: 40, rating: 4.6, reviews: 312, badge: 'Popular', featured: true },
  { name: 'Leather Travel Backpack', description: 'Water-resistant travel backpack with padded laptop compartment.', price: 1999, oldPrice: 2599, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', stock: 30, rating: 4.5, reviews: 156, badge: 'New', featured: true },
  { name: 'Premium Coffee Maker', description: 'Programmable coffee maker for rich fresh coffee every morning.', price: 3499, oldPrice: 4299, category: 'Home', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85', stock: 15, rating: 4.7, reviews: 98, badge: 'Top Rated' },
  { name: 'Minimal LED Desk Lamp', description: 'Adjustable LED lamp with warm and cool light modes for work or study.', price: 1299, oldPrice: 1799, category: 'Home', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85', stock: 35, rating: 4.4, reviews: 77, badge: 'Deal' },
  { name: 'Professional Camera', description: 'Mirrorless camera with 24MP sensor, fast autofocus and 4K video.', price: 54999, oldPrice: 61999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85', stock: 8, rating: 4.9, reviews: 421, badge: 'Premium' },
  { name: 'Classic Analog Watch', description: 'Premium stainless-steel watch with a timeless leather strap.', price: 3999, oldPrice: 4999, category: 'Accessories', image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85', stock: 22, rating: 4.6, reviews: 143, badge: 'Limited' },
  { name: 'Cotton Casual Shirt', description: 'Soft breathable cotton shirt designed for comfort and daily wear.', price: 1499, oldPrice: 1999, category: 'Fashion', image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85', stock: 50, rating: 4.5, reviews: 205, badge: '25% OFF' },
  { name: 'Portable Bluetooth Speaker', description: 'Compact waterproof speaker with deep bass and 16-hour playback.', price: 2299, oldPrice: 2999, category: 'Electronics', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85', stock: 28, rating: 4.7, reviews: 267, badge: 'Trending' },
  { name: 'Ceramic Dinner Set', description: 'Elegant 12-piece ceramic dinner set for everyday dining and hosting.', price: 2799, oldPrice: 3599, category: 'Home', image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85', stock: 12, rating: 4.4, reviews: 64, badge: 'Home Essential' },
  { name: 'Running Sports Shoes', description: 'Responsive running shoes with lightweight cushioning and strong grip.', price: 3299, oldPrice: 4299, category: 'Fashion', image: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=900&q=85', stock: 32, rating: 4.8, reviews: 188, badge: 'Bestseller' },
]

export async function connectDB() {
  const uri = process.env.MONGO_URI
  if (!uri) throw new Error('MONGO_URI is not configured')

  await mongoose.connect(uri)
  console.log(`MongoDB connected: ${mongoose.connection.host}`)

  const productCount = await Product.countDocuments()
  if (productCount === 0) {
    await Product.insertMany(sampleProducts)
    console.log(`Seeded ${sampleProducts.length} products`)
  }

  const adminEmail = 'admin@shopsphere.com'
  const admin = await User.findOne({ email: adminEmail })
  if (!admin) {
    await User.create({ name: 'ShopSphere Admin', email: adminEmail, passwordHash: await bcrypt.hash('Admin@123', 12), role: 'admin' })
    console.log('Seeded admin account: admin@shopsphere.com')
  }
}
