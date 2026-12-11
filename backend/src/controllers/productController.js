import Product from '../models/Product.js'

export async function getProducts(req, res, next) {
  try {
    const { search, category, sort } = req.query
    const filter = {}
    if (search) filter.name = { $regex: search, $options: 'i' }
    if (category && category !== 'all') filter.category = category

    const sortOption = sort === 'price_desc' ? { price: -1 } : sort === 'price_asc' ? { price: 1 } : { createdAt: -1 }
    const products = await Product.find(filter).sort(sortOption)
    res.json({ products })
  } catch (error) { next(error) }
}

export async function getProductById(req, res, next) {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json({ product })
  } catch (error) { next(error) }
}

export async function create(req, res) { res.status(201).json(await Product.create(req.body)) }
export async function update(req, res) { const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); if (!p) return res.status(404).json({ message: 'Product not found' }); res.json(p) }
export async function remove(req, res) { const p = await Product.findByIdAndDelete(req.params.id); if (!p) return res.status(404).json({ message: 'Product not found' }); res.json({ message: 'Product deleted' }) }
