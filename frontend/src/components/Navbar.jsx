import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartCount(cart.length);
  }, []);

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    navigate("/");
  };

  return (
    <div className="navbar">
      {/* Logo */}
      <div className="nav-logo" onClick={() => navigate("/home")}>
        LuxeCart
      </div>

      {/* Search */}
      <div className="nav-search">
        <input placeholder="Search premium products..." />
      </div>

      {/* Actions */}
      <div className="nav-actions">
        {/* Cart */}
        <div className="cart-icon" onClick={() => navigate("/cart")}>
          🛒
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </div>

        {/* Orders */}
        <button
          className="nav-btn outline-btn"
          onClick={() => navigate("/orders")}
        >
          Orders
        </button>

        {/* Admin */}
        <button
          className="nav-btn outline-btn"
          onClick={() => navigate("/admin-login")}
        >
          Admin
        </button>

        {/* Logout */}
        <button
          className="nav-btn primary-btn"
          onClick={logoutHandler}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;