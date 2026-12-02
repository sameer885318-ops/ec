
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Fetch Products From Backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:3000/api/products"
        );

        const data = await response.json();

        if (!response.ok || data.success === false) {
          throw new Error(
            data.message || "Failed to load products"
          );
        }

        // Handle API Response
        const productList = Array.isArray(data)
          ? data
          : data.products || data.data || [];

        setProducts(productList);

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

  // Open Product Details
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

        {/* Loading */}
        {loading && (
          <p>Loading products...</p>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="error">
            {error}
          </p>
        )}

        {/* Empty Products */}
        {!loading && !error && products.length === 0 && (
          <p>No products added yet!</p>
        )}

        {/* Product List */}
        {!loading &&
          !error &&
          products.map((product) => (
            <div
              className="product-card"
              key={product._id || product.id}
            >

              {/* Product Image */}
              <img
                loading="lazy"
                src={
                  product.image ||
                  "/placeholder.png"
                }
                alt={
                  product.name ||
                  "Product"
                }
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/placeholder.png";
                }}
              />

              {/* Product Name */}
              <h3>
                {product.name || "Unnamed Product"}
              </h3>

              {/* Product Price */}
              <p>
                Price: ₹{product.price ?? 0}
              </p>

              {/* Product Quantity */}
              <p>
                Quantity: {product.quantity ?? 0}
              </p>

              {/* Buy Now Button */}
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
