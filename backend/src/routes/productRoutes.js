import { Router } from 'express'
import { getProducts, getProductById, create, update, remove } from '../controllers/productController.js'
import { protect } from '../middleware/authMiddleware.js'
import { adminOnly } from '../middleware/adminMiddleware.js'

const router = Router()

router.get('/', getProducts)
router.get('/:id', getProductById)
router.post('/', protect, adminOnly, create)
router.put('/:id', protect, adminOnly, update)
router.delete('/:id', protect, adminOnly, remove)

export default router
