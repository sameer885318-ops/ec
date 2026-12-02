
import React, { useState } from "react";

function Checkout({ cart }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * (item.cartQuantity || 1),
    0
  );

  const handleCheckout = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert("Customer details submitted. Payment integration is pending.");
  };

  return (
    <div style={{
      maxWidth:"600px",
      margin:"40px auto",
      padding:"25px",
      boxShadow:"0 0 12px #ddd",
      borderRadius:"10px"
    }}>
      <h1>Checkout</h1>

      <h3>Order Summary</h3>

      {cart.map(item => (
        <p key={item._id || item.id}>
          {item.name} × {item.cartQuantity || 1}
          {" — ₹"}
          {Number(item.price) * (item.cartQuantity || 1)}
        </p>
      ))}

      <h2>Total Amount: ₹{total.toFixed(2)}</h2>

      <hr />

      <form onSubmit={handleCheckout}>
        <h3>Customer Details</h3>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
          style={inputStyle}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={inputStyle}
        />

        <textarea
          placeholder="Delivery Address"
          value={address}
          onChange={e => setAddress(e.target.value)}
          required
          style={{...inputStyle, height:"100px"}}
        />

        <button type="submit" style={buttonStyle}>
          Continue to Payment
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  display:"block",
  width:"100%",
  boxSizing:"border-box",
  padding:"12px",
  margin:"15px 0",
  border:"1px solid #ccc",
  borderRadius:"5px"
};

const buttonStyle = {
  width:"100%",
  padding:"13px",
  background:"#198754",
  color:"white",
  border:0,
  borderRadius:"5px",
  cursor:"pointer"
};

export default Checkout;
