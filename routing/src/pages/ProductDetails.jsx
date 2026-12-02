
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

function ProductDetails({ cart, setCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`${API_URL}/api/products/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Product not found");
        }

        setProduct(data.product || data.data || data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const addToCart = () => {
    if (!product) return;

    const existing = cart.find(
      (item) => (item._id || item.id) === (product._id || product.id)
    );

    if (existing) {
      setCart(cart.map((item) =>
        (item._id || item.id) === (product._id || product.id)
          ? { ...item, cartQuantity: (item.cartQuantity || 1) + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, cartQuantity: 1 }]);
    }

    alert("Product added to cart!");
  };

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;
  if (!product) return <h2>Product not found</h2>;

  return (
    <div style={{padding:"40px", maxWidth:"900px", margin:"auto"}}>
      <div style={{
        display:"flex",
        flexWrap:"wrap",
        gap:"30px",
        alignItems:"center"
      }}>
        <img
          src={product.image || "https://placehold.co/400x300?text=Product"}
          alt={product.name}
          style={{width:"100%", maxWidth:"400px", objectFit:"contain"}}
        />

        <div>
          <h1>{product.name}</h1>
          <h2>₹{product.price}</h2>
          <p>Available Quantity: {product.quantity}</p>

          <button onClick={addToCart} style={buttonStyle}>
            Add To Cart
          </button>

          <button
            onClick={() => navigate("/cart")}
            style={{...buttonStyle, background:"#198754", marginLeft:"10px"}}
          >
            Go To Cart
          </button>
        </div>
      </div>
    </div>
  );
}

const buttonStyle = {
  padding:"12px 20px",
  background:"#222",
  color:"white",
  border:0,
  borderRadius:"5px",
  cursor:"pointer"
};

export default ProductDetails;
