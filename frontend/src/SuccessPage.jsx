import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./SuccessPage.css";

function SuccessPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/orders");
    }, 5000); // 5 seconds delay

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    
    <div className="success-container">
      <div className="success-card">
        <div className="checkmark">✔</div>
        <p className="loading-text">
  Preparing your order details...
</p>
        <h2>Payment Successful!</h2>
        <p>Your order has been placed successfully.</p>
        <p>Redirecting to Order History...</p>
      </div>
    </div>
  );
  
}

export default SuccessPage;