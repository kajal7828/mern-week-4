import { Router } from 'express'
import { protect } from '../middleware/authMiddleware.js'
import { adminOnly } from '../middleware/adminMiddleware.js'
import {
  getDashboardStats,
  getUsers,
  getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllOrders,
  updateOrderStatus,
} from '../controllers/adminController.js'

const router = Router()
router.use(protect, adminOnly)

router.get('/dashboard', getDashboardStats)
router.get('/users', getUsers)
router.get('/products', getAdminProducts)
router.post('/products', createProduct)
router.put('/products/:id', updateProduct)
router.delete('/products/:id', deleteProduct)
router.get('/orders', getAllOrders)
router.put('/orders/:id/status', updateOrderStatus)

export default router
