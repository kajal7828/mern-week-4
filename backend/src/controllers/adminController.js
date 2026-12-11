import User from '../models/User.js'
import Product from '../models/Product.js'
import Order from '../models/Order.js'

export async function getDashboardStats(req, res, next) {
  try {
    const [totalUsers, totalProducts, totalOrders, revenueResult] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
      Order.aggregate([{ $group: { _id: null, total: { $sum: '$totalAmount' } } }]),
    ])

    res.json({
      stats: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalSales: revenueResult[0]?.total || 0,
      },
    })
  } catch (error) { next(error) }
}

export async function getUsers(req, res, next) {
  try {
    const users = await User.find().select('-passwordHash').sort({ createdAt: -1 })
    res.json({ users })
  } catch (error) { next(error) }
}

export async function getAdminProducts(req, res, next) {
  try {
    const products = await Product.find().sort({ createdAt: -1 })
    res.json({ products })
  } catch (error) { next(error) }
}

export async function createProduct(req, res, next) {
  try {
    const product = await Product.create(req.body)
    res.status(201).json({ product })
  } catch (error) { next(error) }
}

export async function updateProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json({ product })
  } catch (error) { next(error) }
}

export async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json({ message: 'Product deleted successfully' })
  } catch (error) { next(error) }
}

export async function getAllOrders(req, res, next) {
  try {
    const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 })
    res.json({ orders })
  } catch (error) { next(error) }
}

export async function updateOrderStatus(req, res, next) {
  try {
    const allowedStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']
    if (!allowedStatuses.includes(req.body.status)) return res.status(400).json({ message: 'Invalid order status' })

    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true })
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json({ order })
  } catch (error) { next(error) }
}
