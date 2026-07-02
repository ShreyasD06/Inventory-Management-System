import { useEffect, useState } from "react";

function ProductForm({
  addProduct,
  editingProduct,
  updateProduct,
  cancelEdit,
}) {
  const initialState = {
    name: "",
    category: "",
    price: "",
    quantity: "",
    minStock: "",
  };

  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name || "",
        category: editingProduct.category || "",
        price: editingProduct.price || "",
        quantity: editingProduct.quantity || "",
        minStock: editingProduct.minStock || "",
        _id: editingProduct._id,
      });
    } else {
      setFormData(initialState);
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingProduct) {
      updateProduct(formData);
    } else {
      addProduct(formData);
    }

    setFormData(initialState);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        name="name"
        placeholder="Product Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
        min="0"
        required
      />

      <input
        type="number"
        name="quantity"
        placeholder="Quantity"
        value={formData.quantity}
        onChange={handleChange}
        min="0"
        required
      />

      <input
        type="number"
        name="minStock"
        placeholder="Minimum Stock"
        value={formData.minStock}
        onChange={handleChange}
        min="0"
        required
      />

      <button type="submit">
        {editingProduct ? "Update Product" : "Add Product"}
      </button>

      {editingProduct && (
        <button
          type="button"
          className="cancel-btn"
          onClick={() => {
            cancelEdit();
            setFormData(initialState);
          }}
        >
          Cancel
        </button>
      )}
    </form>
  );
}

export default ProductForm;