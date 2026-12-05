
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const API_URL = "https://ec-backend-ytmz.onrender.com";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/products`
        );

        if (!response.ok) {
          throw new Error(`Server Error: ${response.status}`);
        }

        const data = await response.json();

        if (data.success === false) {
          throw new Error(data.message || "Products not found");
        }

        const productList = Array.isArray(data)
          ? data
          : data.products || data.data || [];

        if (!Array.isArray(productList)) {
          throw new Error("Invalid product data");
        }

        setProducts(productList);

      } catch (err) {
        console.error("Product Fetch Error:", err);
        setError(err.message || "Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleBuyNow = (product) => {
    const productId = product._id || product.id;

    if (!productId) {
      alert("Product ID not found!");
      return;
    }

    navigate(`/product/${productId}`);
  };

  return (
    <div className="home-container">
      <h2>Our Products</h2>

      <div className="products-grid">

        {loading && <p>Loading products...</p>}

        {!loading && error && (
          <p className="error">{error}</p>
        )}

        {!loading && !error && products.length === 0 && (
          <p>No products added yet!</p>
        )}

        {!loading && !error &&
          products.map((product) => (
            <div
              className="product-card"
              key={product._id || product.id}
            >
              <img
                loading="lazy"
                src={product.image || "/placeholder.png"}
                alt={product.name || "Product"}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/placeholder.png";
                }}
              />

              <h3>{product.name || "Unnamed Product"}</h3>

              <p>Price: ₹{product.price ?? 0}</p>

              <p>Quantity: {product.quantity ?? 0}</p>

              <button
                className="bye-now-button"
                onClick={() => handleBuyNow(product)}
              >
                Buy NOW
              </button>
            </div>
          ))}

      </div>
    </div>
  );
}

export default Home;
