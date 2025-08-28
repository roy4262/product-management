import { useEffect, useState } from "react";

export default function ProductForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "general",
    image: "",
    description: "",
    stock: true,
  });

  useEffect(() => {
    if (initial)
      setForm({
        title: initial.title ?? "",
        price: initial.price ?? "",
        category: initial.category ?? "general",
        image: initial.image ?? "",
        description: initial.description ?? "",
        stock: initial.stock ?? true,
      });
  }, [initial]);

  const update = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.price) return;
    onSubmit({ ...initial, ...form, price: Number(form.price) });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="row">
        <input
          placeholder="Name"
          value={form.title}
          onChange={(e) => update("title", e.target.value)}
        />
        <input
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={(e) => update("price", e.target.value)}
        />
      </div>
      <div className="row">
        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => update("image", e.target.value)}
        />
        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) => update("category", e.target.value)}
        />
      </div>
      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => update("description", e.target.value)}
      />
      <label className="row">
        <input
          type="checkbox"
          checked={!!form.stock}
          onChange={(e) => update("stock", e.target.checked)}
        />{" "}
        In Stock
      </label>
      <div className="actions">
        <button type="submit">Save</button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
