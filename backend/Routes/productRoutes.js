import express from 'express';
import { requireAuth, authorize } from '../Middleware/authMiddleware.js';
import {
  addProductController,
  editProduct,
  deleteProduct,
  getProduct,
  getProducts,
  getMyProducts,
} from '../Controller/addProductController.js';

const router = express.Router();

router.put('/EditProduct/:id', requireAuth, authorize('Seller'), editProduct);
router.delete('/DeleteProduct/:id', requireAuth, authorize('Seller'), deleteProduct);
router.get('/Products', getProducts);
router.get('/MyProducts', requireAuth, authorize('Seller'), getMyProducts);
router.get('/Product/:id', getProduct);
router.post('/AddProduct', requireAuth, authorize('Seller'), addProductController);

export default router;
