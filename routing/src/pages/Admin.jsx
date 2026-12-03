
import React, { useEffect, useState, useCallback } from "react";
import "./Admin.css";

const API_URL = (
  import.meta.env.VITE_API_URL || "https://ec-backend-ytmz.onrender.com"
).replace(/\/$/, "");

// Change this password
const ADMIN_PASSWORD = "Admin@123";

async function apiRequest(url, options = {}) {
  let response;

  try {
    response = await fetch(url, options);
  } catch {
    throw new Error("Backend se connection nahi ho raha.");
  }

  const contentType = response.headers.get("content-type") || "";
  const text = await response.text();

  let data = {};

  if (text) {
    if (contentType.includes("application/json")) {
      data = JSON.parse(text);
    } else {
      throw new Error(`Invalid backend response. HTTP ${response.status}`);
    }
  }

  if (!response.ok) {
    throw new Error(data.message || `HTTP ${response.status}`);
  }

  return data;
}

function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    sessionStorage.getItem("adminLoggedIn") === "true"
  );

  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    name: "",
    price: "",
    quantity: "",
    image: ""
  });

  // Admin Login
  const handleLogin = (e) => {
    e.preventDefault();

    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem("adminLoggedIn", "true");
      setIsLoggedIn(true);
      setPassword("");
      setLoginError("");
    } else {
      setLoginError("Incorrect password! Please try again.");
      setPassword("");
    }
  };

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem("adminLoggedIn");
    setIsLoggedIn(false);
  };

  // Fetch Products
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await apiRequest(`${API_URL}/api/products`);

      const list = Array.isArray(data)
        ? data
        : data.products || data.data || [];

      if (!Array.isArray(list)) {
        throw new Error("Invalid products data received.");
      }

      setProducts(list);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      fetchProducts();
    }
  }, [isLoggedIn, fetchProducts]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const resetForm = () => {
    setForm({
      name: "",
      price: "",
      quantity: "",
      image: ""
    });

    setEditingId(null);
    setError("");
    setSuccess("");
  };

  // Add / Update Product
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setError("Product name is required.");
      return;
    }

    const price = Number(form.price);
    const quantity = Number(form.quantity);

    if (!Number.isFinite(price) || price <= 0) {
      setError("Enter a valid product price.");
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 0) {
      setError("Enter a valid quantity.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const isEditing = Boolean(editingId);

      const url = isEditing
        ? `${API_URL}/api/products/${editingId}`
        : `${API_URL}/api/products/add`;

      const data = await apiRequest(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: form.name.trim(),
          price,
          quantity,
          image: form.image.trim()
        })
      });

      resetForm();

      setSuccess(
        data.message ||
          (isEditing
            ? "Product updated successfully!"
            : "Product added successfully!")
      );

      await fetchProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Edit Product
  const handleEdit = (product) => {
    const id = product._id || product.id;

    if (!id) {
      setError("Product ID missing.");
      return;
    }

    setEditingId(id);

    setForm({
      name: product.name || "",
      price: String(product.price ?? ""),
      quantity: String(product.quantity ?? ""),
      image: product.image || ""
    });

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete Product
  const handleDelete = async (id) => {
    if (!id) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      setSuccess("");

      const data = await apiRequest(
        `${API_URL}/api/products/${id}`,
        { method: "DELETE" }
      );

      setSuccess(data.message || "Product deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      await fetchProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  // Login Screen
  if (!isLoggedIn) {
    return (
      <div className="admin-login-container">
        <div className="admin-login-card">
          <h1>Admin Login</h1>
          <p>Please enter your admin password</p>

          {loginError && (
            <div className="admin-login-error">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Enter Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />

            <button type="submit">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="admin-container">

      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage your store products</p>
        </div>

        <div>
          <span className="admin-badge">ADMIN PANEL</span>

          <button
            type="button"
            onClick={handleLogout}
            className="admin-logout-btn"
          >
            Logout
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="admin-error">
          {error}
        </div>
      )}

      {success && (
        <div role="status" className="admin-success">
          {success}
        </div>
      )}

      <div className="admin-stats">
        <div className="admin-stat-card">
          <h3>Total Products</h3>
          <h1>{products.length}</h1>
        </div>
      </div>

      <div className="admin-form-card">
        <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            required
            maxLength={120}
          />

          <input
            type="number"
            name="price"
            placeholder="Product Price"
            value={form.price}
            onChange={handleChange}
            min="0.01"
            step="0.01"
            required
          />

          <input
            type="number"
            name="quantity"
            placeholder="Product Quantity"
            value={form.quantity}
            onChange={handleChange}
            min="0"
            step="1"
            required
          />

          <input
            type="url"
            name="image"
            placeholder="Product Image URL"
            value={form.image}
            onChange={handleChange}
          />

          {form.image && (
            <img
              src={form.image}
              alt="Product Preview"
              className="admin-preview"
            />
          )}

          <div className="admin-form-buttons">
            <button
              type="submit"
              className="admin-save-btn"
              disabled={saving}
            >
              {saving
                ? "Please wait..."
                : editingId
                  ? "Update Product"
                  : "Add Product"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="admin-cancel-btn"
                disabled={saving}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="admin-products">
        <div className="admin-products-heading">
          <h2>All Products ({products.length})</h2>

          <button
            type="button"
            onClick={fetchProducts}
            disabled={loading}
          >
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <p>No products available. Add your first product!</p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => {
                  const id = product._id || product.id;

                  return (
                    <tr key={id}>
                      <td>
                        <img
                          src={
                            product.image ||
                            "https://placehold.co/70x70?text=Product"
                          }
                          alt={product.name}
                          className="admin-product-image"
                        />
                      </td>

                      <td>{product.name}</td>

                      <td>
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </td>

                      <td>{product.quantity}</td>

                      <td>
                        <button
                          type="button"
                          onClick={() => handleEdit(product)}
                          className="admin-edit-btn"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(id)}
                          className="admin-delete-btn"
                          disabled={deletingId === id}
                        >
                          {deletingId === id ? "Deleting..." : "Delete"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Admin;
