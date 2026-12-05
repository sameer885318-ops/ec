
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import "./App.css";

import Navbar from "./nav";
import Page from "./landingpage";
import Home from "./Home";
import About from "./About";

// Admin Dashboard
import Admin from "./pages/Admin";

// Other Pages
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <BrowserRouter>

      <Navbar cartCount={cart.length} />

      <Routes>

        {/* Landing Page */}
        <Route path="/" element={<Page />} />

        {/* Home Page */}
        <Route path="/home" element={<Home />} />

        {/* Products */}
        <Route path="/products" element={<Products />} />

        {/* Product Details */}
        <Route
          path="/product/:id"
          element={
            <ProductDetails
              cart={cart}
              setCart={setCart}
            />
          }
        />

        {/* Cart */}
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              setCart={setCart}
            />
          }
        />

        {/* Checkout */}
        <Route
          path="/checkout"
          element={<Checkout cart={cart} />}
        />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Signup */}
        <Route path="/signup" element={<Signup />} />

        {/* About */}
        <Route path="/about" element={<About />} />

        {/* Admin */}
        <Route path="/admin" element={<Admin />} />

        {/* Unknown Route */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
