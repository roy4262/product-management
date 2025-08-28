import { createAsyncThunk, createSlice, nanoid } from "@reduxjs/toolkit";
import {
  fetchProductsApi,
  addProductApi,
  updateProductApi,
  deleteProductApi,
} from "./api";

// --- Thunks ---
export const fetchProducts = createAsyncThunk("products/fetchAll", async () => {
  return await fetchProductsApi();
});

export const addProduct = createAsyncThunk("products/add", async (product) => {
  // ensure required shape for fakestore
  const payload = {
    title: product.title,
    price: Number(product.price),
    description: product.description ?? "",
    image: product.image ?? "https://via.placeholder.com/150",
    category: product.category ?? "general",
    stock: product.stock ?? true,
  };
  return await addProductApi(payload);
});

export const updateProduct = createAsyncThunk(
  "products/update",
  async (product) => {
    return await updateProductApi(product);
  }
);

export const deleteProduct = createAsyncThunk("products/delete", async (id) => {
  return await deleteProductApi(id);
});

const initialState = {
  list: [],
  loading: false,
  error: null,
  search: "",
  category: "all",
  sortBy: "none", // 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc'
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    setCategory(state, action) {
      state.category = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to load products";
      })
      // Add
      .addCase(addProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.list.unshift({
          ...action.payload,
          id: action.payload.id ?? nanoid(),
        });
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to add product";
      })
      // Update
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;
        const idx = state.list.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) state.list[idx] = action.payload;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to update product";
      })
      // Delete
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.list = state.list.filter((p) => p.id !== action.payload);
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to delete product";
      });
  },
});

export const { setSearch, setCategory, setSortBy } = productsSlice.actions;
export default productsSlice.reducer;
