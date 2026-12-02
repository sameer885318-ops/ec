
import React from "react";
import { Link } from "react-router-dom";

function Cart({ cart, setCart }) {
  const removeItem = (id) => {
    setCart(cart.filter(item => (item._id || item.id) !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;

    setCart(cart.map(item =>
      (item._id || item.id) === id
        ? { ...item, cartQuantity: quantity }
        : item
    ));
  };

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * (item.cartQuantity || 1),
    0
  );

  return (
    <div style={{padding:"30px", maxWidth:"900px", margin:"auto"}}>
      <h1>My Shopping Cart</h1>

      {cart.length === 0 ? (
        <div>
          <h3>Your cart is empty!</h3>
          <Link to="/products">Continue Shopping</Link>
        </div>
      ) : (
        <>
          {cart.map(item => {
            const id = item._id || item.id;

            return (
              <div key={id} style={{
                display:"flex",
                flexWrap:"wrap",
                alignItems:"center",
                justifyContent:"space-between",
                gap:"15px",
                padding:"15px",
                borderBottom:"1px solid #ddd"
              }}>
                <img
                  src={item.image || "https://placehold.co/100?text=Product"}
                  alt={item.name}
                  style={{width:"90px", height:"90px", objectFit:"contain"}}
                />

                <div>
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                </div>

                <input
                  type="number"
                  min="1"
                  value={item.cartQuantity || 1}
                  onChange={(e) => updateQuantity(id, Number(e.target.value))}
                  style={{width:"60px", padding:"8px"}}
                />

                <button
                  onClick={() => removeItem(id)}
                  style={buttonStyle}
                >
                  Remove
                </button>
              </div>
            );
          })}

          <h2>Total: ₹{total.toFixed(2)}</h2>

          <Link to="/checkout">
            <button style={{...buttonStyle, background:"#198754"}}>
              Proceed To Checkout
            </button>
          </Link>
        </>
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

export default Cart;
