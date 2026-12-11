import Order from '../models/Order.js'
import Product from '../models/Product.js'

export async function createOrder(req, res, next) {
  try {
    const { items, shippingAddress } = req.body
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'Cart items are required' })

    let totalAmount = 0
    const orderItems = []

    for (const item of items) {
      const product = await Product.findById(item.product)
      if (!product) return res.status(404).json({ message: 'A product in the cart no longer exists' })
      if (product.stock < item.quantity) return res.status(400).json({ message: `Insufficient stock for ${product.name}` })

      orderItems.push({ product: product._id, name: product.name, image: product.image, price: product.price, quantity: item.quantity })
      totalAmount += product.price * item.quantity
      product.stock -= item.quantity
      await product.save()
    }

    const order = await Order.create({ user: req.user._id, items: orderItems, totalAmount, shippingAddress })
    res.status(201).json({ order })
  } catch (error) { next(error) }
}

export async function getMyOrders(req, res, next) {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.product', 'name image').sort({ createdAt: -1 })
    res.json({ orders })
  } catch (error) { next(error) }
}

export async function getOrderById(req, res, next) {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id })
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json({ order })
  } catch (error) { next(error) }
}
