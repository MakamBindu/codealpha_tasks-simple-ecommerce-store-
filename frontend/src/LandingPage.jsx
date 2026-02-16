import { Link } from "react-router-dom";
import "./Landing.css";

function LandingPage() {
  return (
    <div className="landing-container">
      <div className="landing-card">
        <h1>
          Welcome to <span>LuxeCart</span>
        </h1>

        <p>
          Discover curated luxury collections crafted for modern elegance.
        </p>

        <div className="landing-buttons">
          <Link to="/login" style={{ textDecoration: "none" }}>
            <button className="btn primary">Login</button>
          </Link>

          <Link to="/register" style={{ textDecoration: "none" }}>
            <button className="btn secondary">Register</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;