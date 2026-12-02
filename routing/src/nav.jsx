
import { Link } from "react-router-dom";
import { useState } from "react";
import "./App.css";

function Navbar({ cartCount = 0 }) {
  const [showMenu, setShowMenu] = useState(false);

  const closeMenu = () => setShowMenu(false);

  return (
    <nav className="navbar">

      {/* Logo */}
      <Link to="/" className="logo" onClick={closeMenu}>
        U.S
      </Link>

      {/* Hamburger */}
      <i
        className={`fa-solid ${showMenu ? "fa-xmark" : "fa-bars"} menu-icon`}
        onClick={() => setShowMenu(!showMenu)}
      ></i>

      {/* Navigation */}
      <div className={`nav-links ${showMenu ? "active" : ""}`}>

        <Link to="/home" onClick={closeMenu}>
          Home
        </Link>

        <Link to="/products" onClick={closeMenu}>
          Products
        </Link>

        <Link to="/about" onClick={closeMenu}>
          About
        </Link>

        {/* Admin Dashboard */}
        <Link
          to="/admin"
          className="add-product-btn"
          onClick={closeMenu}
        >
          <i className="fa-solid fa-gauge"></i> Admin Dashboard
        </Link>

        <Link to="/cart" onClick={closeMenu}>
          <i className="fa-solid fa-cart-shopping"></i>
          Cart ({cartCount})
        </Link>

        <Link to="/login" onClick={closeMenu}>
          Login
        </Link>

        <Link to="/signup" onClick={closeMenu}>
          Signup
        </Link>

      </div>

      {/* Search */}
      <div className="search-box">
        <input type="text" placeholder="Search products..." />
        <i className="fa-solid fa-magnifying-glass"></i>
      </div>

    </nav>
  );
}

export default Navbar;
