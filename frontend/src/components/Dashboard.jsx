function Dashboard({ products }) {
  const totalProducts = products.length;

  const lowStock = products.filter(
    (p) => p.quantity <= p.minStock
  ).length;

  const categories = new Set(
    products.map((p) => p.category)
  ).size;

  const inventoryValue = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  return (
    <div className="dashboard">

      <div className="card">
        <h3>Total Products</h3>
        <h2>{totalProducts}</h2>
      </div>

      <div className="card">
        <h3>Low Stock</h3>
        <h2>{lowStock}</h2>
      </div>

      <div className="card">
        <h3>Categories</h3>
        <h2>{categories}</h2>
      </div>

      <div className="card">
        <h3>Inventory Value</h3>
        <h2>₹ {inventoryValue.toLocaleString()}</h2>
      </div>

    </div>
  );
}

export default Dashboard;