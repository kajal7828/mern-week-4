import mongoose from 'mongoose'

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Product name is required'], trim: true },
    description: { type: String, required: [true, 'Description is required'], trim: true },
    price: { type: Number, required: [true, 'Price is required'], min: 0 },
    oldPrice: { type: Number, default: 0, min: 0 },
    category: { type: String, required: [true, 'Category is required'], trim: true },
    image: { type: String, default: '' },
    stock: { type: Number, required: true, min: 0, default: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviews: { type: Number, default: 0, min: 0 },
    badge: { type: String, default: '' },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true },
)

export default mongoose.model('Product', productSchema)
