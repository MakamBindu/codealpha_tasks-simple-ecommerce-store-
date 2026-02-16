import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();
  const [sortOption, setSortOption] = useState("");

  const products = [
    {
      id: 1,
      name: "iPhone 15",
      price: 80000,
      description: "128GB | A16 Bionic | Super Retina Display",
      rating: 4.8,
      image: "https://via.placeholder.com/200"
    },
    {
      id: 2,
      name: "Wireless Mouse",
      price: 1200,
      description: "Ergonomic | Bluetooth 5.0 | 2 Year Warranty",
      rating: 4.3,
      image: "https://via.placeholder.com/200"
    },
    {
      id: 3,
      name: "HP Laptop",
      price: 65000,
      description: "16GB RAM | 512GB SSD | Intel i7",
      rating: 4.6,
      image: "https://via.placeholder.com/200"
    },
    {
      id: 4,
      name: "Samsung S24",
      price: 75000,
      description: "256GB | AMOLED | Snapdragon 8 Gen",
      rating: 4.7,
      image: "https://via.placeholder.com/200"
    }
  ];

  // 🔥 SORT LOGIC
  const sortedProducts = [...products].sort((a, b) => {
    if (sortOption === "low") return a.price - b.price;
    if (sortOption === "high") return b.price - a.price;
    if (sortOption === "rating") return b.rating - a.rating;
    return 0;
  });

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to Cart");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Discover Premium Products</h1>

      {/* 🔥 SORT DROPDOWN */}
      <div style={{ marginBottom: 30 }}>
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          style={{
            padding: "10px 15px",
            borderRadius: 10,
            border: "none",
            fontSize: 14
          }}
        >
          <option value="">Sort By</option>
          <option value="low">Price: Low → High</option>
          <option value="high">Price: High → Low</option>
          <option value="rating">Rating: High → Low</option>
        </select>
      </div>

      <div style={styles.grid}>
        {sortedProducts.map((item) => (
          <div key={item.id} style={styles.card}>
            <img src={item.image} alt="" style={styles.image} />
            <h3>{item.name}</h3>
            <p style={styles.desc}>{item.description}</p>
            <p style={styles.rating}>⭐ {item.rating}</p>
            <h2>₹ {item.price}</h2>
            <button
              style={styles.button}
              onClick={() => addToCart(item)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 40 }}>
        <button style={styles.cartBtn} onClick={() => navigate("/cart")}>
          Go to Cart
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "120px 40px",
    background:
      "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    color: "white",
    textAlign: "center"
  },
  heading: {
    marginBottom: 50,
    fontSize: 36
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 30,
    maxWidth: 1200,
    margin: "0 auto"
  },
  card: {
    background: "rgba(255,255,255,0.08)",
    padding: 25,
    borderRadius: 20,
    backdropFilter: "blur(10px)",
    transition: "0.3s"
  },
  image: {
    width: "100%",
    borderRadius: 15,
    marginBottom: 15
  },
  desc: {
    fontSize: 14,
    opacity: 0.7
  },
  rating: {
    margin: "8px 0"
  },
  button: {
    marginTop: 10,
    padding: "10px 20px",
    borderRadius: 10,
    border: "none",
    background: "#00c6ff",
    color: "white",
    cursor: "pointer"
  },
  cartBtn: {
    padding: "12px 30px",
    borderRadius: 12,
    border: "none",
    background: "#00ff94",
    fontWeight: "bold",
    cursor: "pointer"
  }
};