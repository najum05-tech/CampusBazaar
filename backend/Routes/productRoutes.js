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

router.put('/EditProduct/:id', requireAuth, authorize('Buyer', 'Seller', 'Admin'), editProduct);
router.delete('/DeleteProduct/:id', requireAuth, authorize('Buyer', 'Seller', 'Admin'), deleteProduct);
router.get('/Products', getProducts);
router.get('/MyProducts', requireAuth, authorize('Buyer', 'Seller'), getMyProducts);
router.get('/Product/:id', getProduct);
router.post('/AddProduct', requireAuth, authorize('Buyer', 'Seller'), addProductController);

export default router;
