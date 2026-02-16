import { useNavigate } from "react-router-dom";
import "./PaymentPage.css";

function PaymentPage() {
  const navigate = useNavigate();

  const handlePayment = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (!Array.isArray(cart)) {
      console.log("Cart corrupted");
      return;
    }

    const total = cart.length
      ? cart.reduce((sum, item) => sum + item.price * item.qty, 0)
      : 0;

    const newOrder = {
      id: Date.now(),
      items: cart,
      total,
      date: new Date().toLocaleDateString(),
      status: "Placed",
      createdAt: Date.now(),
    };

    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    localStorage.setItem(
      "orders",
      JSON.stringify([...existingOrders, newOrder])
    );

    localStorage.removeItem("cart");

    navigate("/success");
  };

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h2>Complete Your Payment</h2>
        <p>Demo Secure Payment</p>

        <button className="pay-btn" onClick={handlePayment}>
          Pay Now
        </button>
      </div>
    </div>
  );
}

export default PaymentPage;