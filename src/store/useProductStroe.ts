// src/store/useProductStore.ts
import { create } from "zustand";
import { productService } from "../services/productService";
import type { Category, Product } from "../types/pos";

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  categories: Category[];
  fetchProducts: () => Promise<void>;
  fetchCategories: () => Promise<void>;
  removeProduct: (id: number) => Promise<void>;
  addProduct: (product: Product) => Promise<void>;
  updateProduct: (id: number, product: Product) => Promise<void>;
}
const ALL_CAT: Category = { id: 0, name: "All" };
export const useProductStore = create<ProductState>((set) => ({
  products: [],
  loading: false,
  error: null,
  categories: [ALL_CAT],

  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const data: any = await productService.getAllProducts();
      const finalData = Array.isArray(data) ? data : data.products || [];
      set({ products: finalData, loading: false });
    } catch (err: any) {
      set({ error: "ပစ္စည်းစာရင်းယူရတာ မအောင်မြင်ပါ", loading: false });
    }
  },
  fetchCategories: async () => {
    set({ loading: true, error: null });
    try {
      const data: any = await productService.getAllCates();
      const finalData = Array.isArray(data) ? data : data.categories || [];
      // Backend response က ['Coffee', 'Tea'] ဆိုရင် 'All' နဲ့ ပေါင်းလိုက်မယ်
      set({ categories: [ALL_CAT, ...finalData] });
    } catch (err) {
      console.error("Failed to fetch categories", err);
    }
  },
  removeProduct: async (id: number) => {
    await productService.deleteProduct(id);
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    }));
  },
  addProduct: async (newProductData: Product) => {
    set({ loading: true, error: null });
    try {
      // API ကို ပစ္စည်းအသစ်လှမ်းပို့တယ်
      const createdProduct = await productService.createProduct(newProductData);
      console.log("API", createdProduct);

      // Store ထဲက လက်ရှိ products array ထဲကို အသစ်ရောက်လာတာလေး ပေါင်းထည့်တယ်
      set((state) => ({
        products: [...state.products, createdProduct],
        loading: false,
      }));
    } catch (err: any) {
      set({
        error: "ပစ္စည်းအသစ်ထည့်တာ မအောင်မြင်ပါ",
        loading: false,
      });
    }
  },

  // --- Update Product ---
  updateProduct: async (id, updatedData) => {
    set({ loading: true, error: null });
    try {
      const updatedProduct = await productService.updateProduct(
        id,
        updatedData
      );

      console.log("API Response:", updatedProduct);
      set((state) => ({
        products: state.products.map((p) => (p.id === id ? updatedProduct : p)),
        loading: false,
      }));
    } catch (err: any) {
      set({ error: "ပြင်ဆင်မှုမအောင်မြင်ပါ", loading: false });
    }
  },
  //delete product
}));
