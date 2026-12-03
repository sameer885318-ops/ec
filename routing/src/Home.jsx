
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "http://localhost:3000"
).replace(/\/+$/, "");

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
          throw new Error(
            `Server error: ${response.status}`
          );
        }

        const data = await response.json();

        if (data.success === false) {
          throw new Error(
            data.message || "Failed to load products"
          );
        }

        const productList = Array.isArray(data)
          ? data
          : data.products || data.data || [];

        setProducts(
          Array.isArray(productList) ? productList : []
        );

      } catch (err) {
        console.error("Product Fetch Error:", err);
        setError(
          err.message || "Failed to load products"
        );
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
      <div className="products-grid">

        {loading && <p>Loading products...</p>}

        {!loading && error && (
          <p className="error">{error}</p>
        )}

        {!loading && !error && products.length === 0 && (
          <p>No products added yet!</p>
        )}

        {!loading &&
          !error &&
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
                  e.target.onerror = null;
                  e.target.src = "/placeholder.png";
                }}
              />

              <h3>
                {product.name || "Unnamed Product"}
              </h3>

              <p>Price: ₹{product.price ?? 0}</p>

              <p>
                Quantity: {product.quantity ?? 0}
              </p>

              <button
                className="bye-now-button"
                onClick={() => handleBuyNow(product)}
                style={{
                  marginTop: "10px",
                  padding: "8px 16px",
                  cursor: "pointer",
                  backgroundColor: "black",
                  color: "white",
                  borderRadius: "20px",
                  border: "none"
                }}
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
