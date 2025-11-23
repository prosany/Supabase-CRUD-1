import { ProductRepository } from './product.repository.js';
import { ApiError } from '../../core/apiError.js';
import { ProductSchema } from './product.validation.js';

export const ProductService = {
  async createProduct(body) {
    const parsed = ProductSchema.safeParse(body);
    if (!parsed.success)
      throw new ApiError(400, parsed.error.errors[0].message);

    const { data, error } = await ProductRepository.create(parsed.data);
    if (error) throw new ApiError(400, error.message);

    return data;
  },

  async getProducts() {
    const { data, error } = await ProductRepository.findAll();
    if (error) throw new ApiError(400, error.message);

    return data;
  },

  async getProduct(id) {
    const { data, error } = await ProductRepository.findById(id);
    if (error) throw new ApiError(404, 'Product not found');

    return data;
  },

  async updateProduct(id, body) {
    const parsed = ProductSchema.partial().safeParse(body);
    if (!parsed.success)
      throw new ApiError(400, parsed.error.errors[0].message);

    const { data, error } = await ProductRepository.update(id, parsed.data);
    if (error) throw new ApiError(400, error.message);

    return data;
  },

  async deleteProduct(id) {
    const { data, error } = await ProductRepository.remove(id);
    if (error) throw new ApiError(400, error.message);

    return data;
  },
};
