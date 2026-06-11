function ProductModal({ product, closeModal, addToCart }) {
  
  const handleAddAndClose = () => {
    addToCart(product);
    alert(`🛒 "${product.title}" berhasil ditambahkan ke keranjang!`);
    closeModal();
  };

  return (
    <div className="modal-bg" onClick={closeModal}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={closeModal}>✕</button>
        
        <div className="modal-img-container">
          <img src={product.image} alt={product.title} />
        </div>

        <span className="category-badge">{product.category}</span>
        <h2>{product.title}</h2>
        
        <div style={{ display: "flex", gap: "15px", marginBottom: "15px", alignItems: "center" }}>
          <span className="price" style={{ fontSize: "1.4rem", color: "#646cff" }}>${product.price}</span>
          <span className="rating" style={{ background: "#fef3c7", padding: "2px 8px", borderRadius: "6px", fontSize: "0.85rem" }}>
            ⭐ {product.rating?.rate} ({product.rating?.count} ulasan)
          </span>
        </div>

        <p className="modal-desc">{product.description}</p>

        <button className="btn-primary-action" onClick={handleAddAndClose}>
          📥 Masukkan ke Keranjang
        </button>
      </div>
    </div>
  );
}

export default ProductModal;