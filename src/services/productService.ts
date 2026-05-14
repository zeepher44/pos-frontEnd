import type { Category, Product } from "../types/pos";
import { api } from "./api";

export const productService = {
  getAllProducts: async (): Promise<Product[]> => {
    const response = await api.get("/api/product");
    return response.data;
  },
  getAllCates: async (): Promise<Category[]> => {
    const response = await api.get("/api/category");
    return response.data;
  },
  createProduct: async (product: Product): Promise<Product> => {
    const response = await api.post("/api/product", product);
    return response.data.product;
  },
  updateProduct: async (id: number, data: Product): Promise<Product> => {
    const response = await api.patch(`/api/product/${id}`, data);
    return response.data.product;
  },
  deleteProduct: async (id: number) => {
    const response = await api.delete(`/api/product/${id}`);
    return response.data;
  },
};
