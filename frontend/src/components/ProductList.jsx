function ProductList({ products, onEdit, onDelete }) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <h3>No products found</h3>
        <p>Add a product to get started.</p>
      </div>
    );
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Category</th>
          <th>Price (₹)</th>
          <th>Quantity</th>
          <th>Min Stock</th>
          <th>Status</th>
          <th>Actions</th>
          <th>Created</th>
        </tr>
      </thead>

      <tbody>
        {products.map((product) => {
          const isLowStock = product.quantity <= product.minStock;

          return (
            <tr
              key={product._id}
              className={isLowStock ? "low-stock" : ""}
            >
              <td>{product.name}</td>

              <td>{product.category}</td>

              <td>₹ {product.price}</td>

              <td>{product.quantity}</td>

              <td>{product.minStock}</td>

                <td>
                    {new Date(product.createdAt).toLocaleDateString("en-IN")}
                </td>

              <td>
                {isLowStock ? (
                  <span className="badge danger">
                    ⚠ Low Stock
                  </span>
                ) : (
                  <span className="badge success">
                    In Stock
                  </span>
                )}
              </td>

              <td>
                <button
                  type="button"
                  onClick={() => onEdit(product)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => onDelete(product._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default ProductList;