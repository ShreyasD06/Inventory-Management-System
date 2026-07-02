import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import api from "./services/api";

import Dashboard from "./components/Dashboard";
import ProductForm from "./components/ProductForm";
import SearchFilter from "./components/SearchFilter";
import ProductList from "./components/ProductList";

function App() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  // =============================
  // Fetch Products
  // =============================
  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch products.");
    }
  };

  // =============================
  // Add Product
  // =============================
  
   // =============================
// Add Product
// =============================
const addProduct = async (product) => {
  // Check for duplicate product names
  const exists = products.some(
    (p) =>
      p.name.trim().toLowerCase() ===
      product.name.trim().toLowerCase()
  );

  if (exists) {
    toast.error("Product already exists.");
    return;
  }

  try {
    await api.post("/products", {
      ...product,
      price: Number(product.price),
      quantity: Number(product.quantity),
      minStock: Number(product.minStock),
    });

    toast.success("Product added successfully!");

    fetchProducts();
  } catch (err) {
    console.error(err);
    toast.error("Unable to add product.");
  }
};

  // =============================
  // Update Product
  // =============================
  const updateProduct = async (product) => {
    try {
      await api.put(`/products/${product._id}`, {
        ...product,
        price: Number(product.price),
        quantity: Number(product.quantity),
        minStock: Number(product.minStock),
      });

      toast.success("Product updated successfully!");

      setEditingProduct(null);

      fetchProducts();
    } catch (err) {
      console.error(err);
      toast.error("Unable to update product.");
    }
  };

  // =============================
  // Delete Product
  // =============================
  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/products/${id}`);

      toast.success("Product deleted successfully!");

      fetchProducts();
    } catch (err) {
      console.error(err);
      toast.error("Unable to delete product.");
    }
  };

  // =============================
  // Cancel Editing
  // =============================
  const cancelEdit = () => {
    setEditingProduct(null);
  };

  // =============================
  // Categories
  // =============================
  const categories = [...new Set(products.map((p) => p.category))];

  // =============================
  // Search + Filter
  // =============================
  const filteredProducts = useMemo(() => {
  return products
    .filter((product) => {
      const matchSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory =
        category === "" || product.category === category;

      return matchSearch && matchCategory;
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}, [products, search, category]);
  return (
    <div className="container">
      <h1>📦 Inventory Management System</h1>

      <Dashboard products={products} />

      <ProductForm
        addProduct={addProduct}
        editingProduct={editingProduct}
        updateProduct={updateProduct}
        cancelEdit={cancelEdit}
      />

      <SearchFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        categories={categories}
      />

      <ProductList
        products={filteredProducts}
        onEdit={setEditingProduct}
        onDelete={deleteProduct}
      />
    </div>
  );
}

export default App;