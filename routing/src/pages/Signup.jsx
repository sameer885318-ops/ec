
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "https://ec-backend-ytmz.onrender.com";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed");
      }

      alert("Account created successfully!");
      navigate("/login");

    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSignup} style={formStyle}>
        <h2>Create Account</h2>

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
          placeholder="Email Address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          minLength="6"
          required
          style={inputStyle}
        />

        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? "Creating Account..." : "Sign Up"}
        </button>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

const containerStyle = {
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  minHeight:"75vh",
  padding:"20px"
};

const formStyle = {
  width:"100%",
  maxWidth:"400px",
  padding:"30px",
  boxShadow:"0 0 12px #ddd",
  borderRadius:"10px",
  textAlign:"center"
};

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
  padding:"12px",
  background:"#222",
  color:"white",
  border:0,
  borderRadius:"5px",
  cursor:"pointer"
};

export default Signup;
