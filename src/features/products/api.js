// Lightweight API client around fakestoreapi.com
const BASE_URL = "https://fakestoreapi.com/products";

export async function fetchProductsApi() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch products");
  const data = await res.json();
  // Fakestore has no stock; add a derived stock flag randomly for demo
  return data.map((p) => ({
    ...p,
    stock: Math.random() > 0.3, // 70% in stock for demo
  }));
}

export async function addProductApi(product) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  if (!res.ok) throw new Error("Failed to add product");
  const data = await res.json();
  return { ...product, id: data.id ?? Math.floor(Math.random() * 100000) };
}

export async function updateProductApi(product) {
  const res = await fetch(`${BASE_URL}/${product.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  if (!res.ok) throw new Error("Failed to update product");
  const data = await res.json();
  return data;
}

export async function deleteProductApi(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete product");
  return id;
}
