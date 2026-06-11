import { useState, useEffect } from "react";
import axios from "axios";

function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [sortOrder, setSortOrder] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "https://fakestoreapi.com/products"
      );

      setProducts(response.data);
    } catch (err) {
      setError("Gagal mengambil data produk");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(
        "https://fakestoreapi.com/products/categories"
      );

      setCategories(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  let filteredProducts = [...products];

  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.category === selectedCategory
    );
  }

  if (searchTerm) {
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.title
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
    );
  }

  if (sortOrder === "asc") {
    filteredProducts.sort(
      (a, b) => a.price - b.price
    );
  }

  if (sortOrder === "desc") {
    filteredProducts.sort(
      (a, b) => b.price - a.price
    );
  }

  if (loading) {
    return (
      <div style={styles.loading}>
        <h2>Loading Produk...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.loading}>
        <h2>{error}</h2>

        <button
          onClick={fetchProducts}
          style={styles.button}
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1>🛒 Product Catalog</h1>

      <p>
        Total Produk :
        {filteredProducts.length}
      </p>

      <div style={styles.controls}>
        <input
          type="text"
          placeholder="Cari Produk..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          style={styles.input}
        />

        <select
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(
              e.target.value
            )
          }
          style={styles.input}
        >
          <option value="all">
            Semua Kategori
          </option>

          {categories.map((category) => (
            <option
              key={category}
              value={category}
            >
              {category}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(e) =>
            setSortOrder(e.target.value)
          }
          style={styles.input}
        >
          <option value="">
            Urutkan Harga
          </option>

          <option value="asc">
            Termurah
          </option>

          <option value="desc">
            Termahal
          </option>
        </select>
      </div>

      <div style={styles.grid}>
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            style={styles.card}
            onClick={() =>
              setSelectedProduct(product)
            }
          >
            <img
              src={product.image}
              alt={product.title}
              style={styles.image}
            />

            <h3>{product.title}</h3>

            <p>
              ⭐ {product.rating.rate}
            </p>

            <h2>
              ${product.price}
            </h2>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div
          style={styles.modalOverlay}
          onClick={() =>
            setSelectedProduct(null)
          }
        >
          <div
            style={styles.modal}
            onClick={(e) =>
              e.stopPropagation()
            }
          >
            <button
              style={styles.button}
              onClick={() =>
                setSelectedProduct(null)
              }
            >
              Tutup
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.title}
              style={{
                width: "200px",
              }}
            />

            <h2>
              {selectedProduct.title}
            </h2>

            <p>
              {
                selectedProduct.description
              }
            </p>

            <p>
              Kategori :
              {
                selectedProduct.category
              }
            </p>

            <h3>
              Harga :
              $
              {selectedProduct.price}
            </h3>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
  },

  loading: {
    textAlign: "center",
    marginTop: "100px",
  },

  controls: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    flexWrap: "wrap",
  },

  input: {
    padding: "10px",
  },

  button: {
    padding: "10px 15px",
    cursor: "pointer",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill,minmax(250px,1fr))",
    gap: "20px",
  },

  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    cursor: "pointer",
    textAlign: "center",
  },

  image: {
    width: "100%",
    height: "200px",
    objectFit: "contain",
  },

  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      "rgba(0,0,0,0.5)",

    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    background: "white",
    padding: "20px",
    width: "500px",
    borderRadius: "10px",
  },
};

export default ProductCatalog;  