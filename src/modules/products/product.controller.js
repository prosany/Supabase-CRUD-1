import { ProductService } from './product.service.js';
import { asyncHandler } from '../../core/asyncHandler.js';

export const ProductController = {
  create: asyncHandler(async (req, res) => {
    const data = await ProductService.createProduct(req.body);
    res.json({ success: true, data });
  }),

  list: asyncHandler(async (req, res) => {
    const data = await ProductService.getProducts();
    res.json({ success: true, data });
  }),

  get: asyncHandler(async (req, res) => {
    const data = await ProductService.getProduct(req.params.id);
    res.json({ success: true, data });
  }),

  update: asyncHandler(async (req, res) => {
    const data = await ProductService.updateProduct(req.params.id, req.body);
    res.json({ success: true, data });
  }),

  delete: asyncHandler(async (req, res) => {
    const data = await ProductService.deleteProduct(req.params.id);
    res.json({ success: true, data });
  }),
};
