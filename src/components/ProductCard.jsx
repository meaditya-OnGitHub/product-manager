function ProductCard({ products, setEditingProduct }) {
    return (
      <div className="card-grid">
        {products.map((p) => (
          <div key={p.id} className="card">
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <p>{p.category}</p>
            <button onClick={() => setEditingProduct(p)}>Edit</button>
          </div>
        ))}
      </div>
    );
  }
  
  export default ProductCard;
  