
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "https://ec-backend-ytmz.onrender.com";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/api/products`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Products load nahi hue");
        }

        setProducts(
          Array.isArray(data) ? data : data.products || data.data || []
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const cardStyle = {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    textAlign: "center",
    background: "white"
  };

  if (loading) return <h2 style={{textAlign:"center"}}>Loading products...</h2>;
  if (error) return <h2 style={{textAlign:"center", color:"red"}}>{error}</h2>;

  return (
    <div style={{padding:"30px"}}>
      <h1 style={{textAlign:"center"}}>Our Products</h1>

      {products.length === 0 ? (
        <p style={{textAlign:"center"}}>No products available.</p>
      ) : (
        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
          gap:"20px"
        }}>
          {products.map((product) => (
            <div key={product._id || product.id} style={cardStyle}>
              <img
                src={product.image || "https://placehold.co/300x200?text=Product"}
                alt={product.name}
                style={{width:"100%", height:"180px", objectFit:"contain"}}
              />

              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <p>Quantity: {product.quantity}</p>

              <Link to={`/product/${product._id || product.id}`}>
                <button style={buttonStyle}>View Details</button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const buttonStyle = {
  padding:"10px 18px",
  background:"#222",
  color:"white",
  border:0,
  borderRadius:"5px",
  cursor:"pointer"
};

export default Products;
