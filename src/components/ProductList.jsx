import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addProduct,
  deleteProduct,
  fetchProducts,
  setCategory,
  setSearch,
  setSortBy,
  updateProduct,
} from "../features/products/productsSlice";
import ProductForm from "./ProductForm";

export default function ProductList() {
  const dispatch = useDispatch();
  const { list, loading, error, search, category, sortBy } = useSelector(
    (s) => s.products
  );
  const [modal, setModal] = useState({ type: null, product: null });

  useEffect(() => {
    if (!list.length) dispatch(fetchProducts());
  }, [dispatch]);

  const categories = useMemo(() => {
    const set = new Set(list.map((p) => p.category).filter(Boolean));
    return ["all", ...Array.from(set)];
  }, [list]);

  const filtered = useMemo(() => {
    let items = [...list];
    if (search)
      items = items.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    if (category !== "all")
      items = items.filter((p) => p.category === category);

    switch (sortBy) {
      case "price-asc":
        items.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        items.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        items.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "name-desc":
        items.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        break;
    }
    return items;
  }, [list, search, category, sortBy]);

  const openAdd = () => setModal({ type: "add", product: null });
  const openEdit = (p) => setModal({ type: "edit", product: p });
  const closeModal = () => setModal({ type: null, product: null });

  const onAdd = async (values) => {
    await dispatch(addProduct(values));
    closeModal();
  };
  const onEdit = async (values) => {
    await dispatch(updateProduct(values));
    closeModal();
  };

  const onDelete = async (id) => {
    await dispatch(deleteProduct(id));
  };

  return (
    <div className="container">
      <h1>Inventory Dashboard</h1>

      <div className="toolbar">
        <input
          placeholder="Search by name"
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />
        <select
          value={category}
          onChange={(e) => dispatch(setCategory(e.target.value))}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(e) => dispatch(setSortBy(e.target.value))}
        >
          <option value="none">Sort</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A-Z</option>
          <option value="name-desc">Name: Z-A</option>
        </select>
        <button onClick={openAdd}>+ Add Product</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="grid">
        {filtered.map((p) => (
          <div key={p.id} className="card">
            <img src={p.image} alt={p.title} />
            <div className="info">
              <h3>{p.title}</h3>
              <p>${p.price}</p>
              <p className={p.stock ? "in" : "out"}>
                {p.stock ? "In Stock" : "Out of Stock"}
              </p>
            </div>
            <div className="row actions">
              <button onClick={() => openEdit(p)}>Edit</button>
              <button className="danger" onClick={() => onDelete(p.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Simple modal using conditional rendering */}
      {modal.type && (
        <div className="modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{modal.type === "add" ? "Add Product" : "Edit Product"}</h2>
              <button className="icon" onClick={closeModal}>
                ✕
              </button>
            </div>
            <ProductForm
              initial={modal.product}
              onSubmit={modal.type === "add" ? onAdd : onEdit}
              onCancel={closeModal}
            />
          </div>
        </div>
      )}
    </div>
  );
}
