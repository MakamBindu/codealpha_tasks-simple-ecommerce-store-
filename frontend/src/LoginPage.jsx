import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Spinner from "./components/Spinner";
import "./LoginPage.css";

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    setError("");
    setLoading(true);

    // Simulate API delay
    setTimeout(() => {
      if (email === "admin@gmail.com" && password === "admin123") {
        localStorage.setItem(
          "userInfo",
          JSON.stringify({ email, isAdmin: true })
        );
        navigate("/admin");
      } else {
        localStorage.setItem(
          "userInfo",
          JSON.stringify({ email, isAdmin: false })
        );
        navigate("/home");
      }

      setLoading(false);
    }, 2000);
  };

  return (
    <>
      {loading && <Spinner />}

      <div className="auth-container">
        <div className="auth-card">
          <h1>Login</h1>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
            />

            {error && <p className="error-message">{error}</p>}

            <button type="submit" className="auth-btn">
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default LoginPage;