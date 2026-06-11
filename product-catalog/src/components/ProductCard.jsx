function ProductCard({ product, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <div className="card-img-container">
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>
      <h3>{product.title}</h3>
      <div className="card-footer">
        <span className="rating">⭐ {product.rating?.rate || "0"}</span>
        <span className="price">${product.price}</span>
      </div>
    </div>
  );
}

export default ProductCard;