import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

    // Ensure qty exists
    const fixedCart = storedCart.map((item) => ({
      ...item,
      qty: item.qty ? item.qty : 1
    }));

    setCart(fixedCart);
    localStorage.setItem("cart", JSON.stringify(fixedCart));
  }, []);

  const updateQty = (index, type) => {
    const updated = [...cart];

    if (type === "inc") {
      updated[index].qty += 1;
    }

    if (type === "dec" && updated[index].qty > 1) {
      updated[index].qty -= 1;
    }

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Your Cart</h1>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} style={styles.card}>
              <div style={styles.left}>
                <h3>{item.name}</h3>
                <p>₹ {item.price}</p>
              </div>

              <div style={styles.middle}>
                <button
                  style={styles.qtyBtn}
                  onClick={() => updateQty(index, "dec")}
                >
                  −
                </button>

                <span style={styles.qty}>{item.qty}</span>

                <button
                  style={styles.qtyBtn}
                  onClick={() => updateQty(index, "inc")}
                >
                  +
                </button>
              </div>

              <div style={styles.right}>
                <h3>₹ {item.price * item.qty}</h3>
                <button
                  style={styles.remove}
                  onClick={() => removeItem(index)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div style={styles.summary}>
            <h2>Total: ₹ {total}</h2>

            <button
              style={styles.checkout}
              onClick={() => navigate("/shipping")}
            >
              Proceed to Shipping
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "120px 40px",
    background:
      "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    color: "white"
  },
  title: {
    marginBottom: 40
  },
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "rgba(255,255,255,0.08)",
    padding: 25,
    borderRadius: 20,
    marginBottom: 20,
    backdropFilter: "blur(10px)"
  },
  left: {
    flex: 2
  },
  middle: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  right: {
    flex: 1,
    textAlign: "right"
  },
  qtyBtn: {
    padding: "6px 12px",
    borderRadius: 8,
    border: "none",
    background: "#00c6ff",
    color: "white",
    cursor: "pointer"
  },
  qty: {
    margin: "0 12px",
    fontSize: 18,
    fontWeight: "bold"
  },
  remove: {
    marginTop: 8,
    background: "transparent",
    border: "none",
    color: "#ff4d4d",
    cursor: "pointer"
  },
  summary: {
    marginTop: 40,
    textAlign: "right"
  },
  checkout: {
    marginTop: 15,
    padding: "12px 25px",
    borderRadius: 12,
    border: "none",
    background: "#00ff94",
    fontWeight: "bold",
    cursor: "pointer"
  }
};