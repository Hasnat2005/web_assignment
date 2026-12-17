export default function ProductList({ products, loading, error }) {
  if (loading) return <p>Loading products...</p>;
  if (error) return <p className="error">{error}</p>;
  if (products.length === 0) return <p>No products yet. Add your first one above.</p>;

  return (
    <div className="table">
      <table>
        <thead>
          <tr><th>Name</th><th>Category</th><th>Price (Rs)</th></tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>{p.price.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
