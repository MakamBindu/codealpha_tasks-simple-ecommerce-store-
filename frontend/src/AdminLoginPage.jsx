import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAdminLogin = (e) => {
    e.preventDefault();

    // Demo admin credentials
    if (email === "admin@gmail.com" && password === "admin123") {
      const adminData = {
        email,
        isAdmin: true,
      };

      localStorage.setItem("userInfo", JSON.stringify(adminData));

      // Go to Admin Dashboard
      navigate("/admin");
    } else {
      alert("Invalid Admin Credentials");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 style={{ color: "#ff4d4d" }}>Admin Login</h1>
        <p>Authorized access only</p>

        <form onSubmit={handleAdminLogin}>
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Admin Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="auth-btn">
            Login as Admin
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLoginPage;