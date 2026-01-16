import { Router } from 'express';
import { deleteProduct } from '../controllers/products.controller.js';

import {
  createProduct,
  getProducts,
  getLowStockProducts
} from '../controllers/products.controller.js';

const router = Router();

router.post('/', createProduct);
router.get('/', getProducts);
router.get('/low-stock', getLowStockProducts);
router.delete('/:id', deleteProduct);


export default router;
