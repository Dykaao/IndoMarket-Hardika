import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";

// Komponen Modal Keranjang terpisah biar rapi
function CartModal({ cart, closeModal, removeFromCart, clearCart }) {
  const totalHarga = cart.reduce((sum, item) => sum + item.price, 0);

  const handleFinalCheckout = () => {
    alert(`🎉 Pembayaran Sukses!\nTerima kasih telah berbelanja di Marketplace Toko Kami.\nTotal tagihan: $${totalHarga.toFixed(2)}`);
    clearCart();
    closeModal();
  };

  return (
    <div className="modal-bg" onClick={closeModal}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={closeModal}>✕</button>
        <h2>🛍️ Keranjang Belanja Anda</h2>
        
        {cart.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#64748b', margin: '30px 0' }}>Keranjang masih kosong nih.</p>
        ) : (
          <>
            <div className="cart-list">
              {cart.map((item, index) => (
                <div key={index} className="cart-item">
                  <img src={item.image} alt={item.title} />
                  <div className="cart-item-info">
                    <h4>{item.title}</h4>
                    <span className="price" style={{ fontSize: '0.95rem' }}>${item.price}</span>
                  </div>
                  <button className="btn-remove" onClick={() => removeFromCart(index)}>Hapus</button>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '20px', borderTop: '2px solid #e2e8f0', paddingTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600 }}>Total Pembayaran:</span>
              <span className="price" style={{ fontSize: '1.4rem', color: '#646cff' }}>${totalHarga.toFixed(2)}</span>
            </div>
            <button className="btn-checkout-final" onClick={handleFinalCheckout}>
              Selesaikan Pesanan & Bayar
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cart, setCart] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://fakestoreapi.com/products");
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (err) {
      setError("Gagal mengambil data produk.");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products/categories");
      setCategories(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    let result = [...products];
    if (selectedCategory !== "all") {
      result = result.filter((item) => item.category === selectedCategory);
    }
    if (searchTerm) {
      result = result.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (sortOrder === "asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "desc") {
      result.sort((a, b) => b.price - a.price);
    }
    setFilteredProducts(result);
  }, [products, selectedCategory, searchTerm, sortOrder]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, idx) => idx !== indexToRemove));
  };

  if (loading) return <div className="center"><h2>⏳ Memuat Produk Terbaik...</h2></div>;
  if (error) return <div className="center"><h2>{error}</h2><button onClick={fetchProducts}>Coba Lagi</button></div>;

  return (
    <div>
      {/* Navbar Atas Ala E-Commerce asli */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#" className="brand">🛒 IndoMarket</a>
          <button className="cart-icon-btn" onClick={() => setIsCartOpen(true)}>
            <span>Keranjang</span>
            <span className="cart-count">{cart.length}</span>
          </button>
        </div>
      </nav>

      <div className="container">
        <div className="controls">
          <input
            type="text"
            placeholder="Cari produk impianmu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            <option value="all">Semua Kategori</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>

          <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="">Urutkan Harga</option>
            <option value="asc">Termurah</option>
            <option value="desc">Termahal</option>
          </select>
        </div>

        <div className="grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => setSelectedProduct(product)}
            />
          ))}
        </div>

        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            closeModal={() => setSelectedProduct(null)}
            addToCart={addToCart}
          />
        )}

        {isCartOpen && (
          <CartModal
            cart={cart}
            closeModal={() => setIsCartOpen(false)}
            removeFromCart={removeFromCart}
            clearCart={() => setCart([])}
          />
        )}
      </div>
    </div>
  );
}

export default App;