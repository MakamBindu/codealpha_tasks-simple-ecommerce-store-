import { useEffect, useState } from "react";
import "./AdminDashboard.css";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    revenue: 0,
    cancelled: 0,
  });

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const storedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    setOrders(storedOrders);

    const totalOrders = storedOrders.length;

    const revenue = storedOrders
      .filter((o) => o.status !== "Cancelled")
      .reduce((acc, o) => acc + (Number(o.total) || 0), 0);

    const cancelled = storedOrders.filter(
      (o) => o.status === "Cancelled"
    ).length;

    setStats({
      totalOrders,
      revenue,
      cancelled,
    });
  };

  // 🔥 DELETE ORDER
  const deleteOrder = (id) => {
    const updatedOrders = orders.filter((o) => o.id !== id);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    loadOrders();
  };

  // 🔥 UPDATE STATUS
  const updateStatus = (id, newStatus) => {
    const updatedOrders = orders.map((o) =>
      o.id === id ? { ...o, status: newStatus } : o
    );
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    loadOrders();
  };

  // 🔥 Revenue Graph Data
  const chartData = {
    labels: orders.map((o) => o.id),
    datasets: [
      {
        label: "Order Revenue",
        data: orders.map((o) => Number(o.total) || 0),
        backgroundColor: "rgba(54, 162, 235, 0.6)",
      },
    ],
  };

  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p>{stats.totalOrders}</p>
        </div>

        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p>₹ {stats.revenue.toLocaleString()}</p>
        </div>

        <div className="stat-card">
          <h3>Cancelled Orders</h3>
          <p>{stats.cancelled}</p>
        </div>
      </div>
      <div className="chart-container">
  <h2>Revenue Overview</h2>
  <Bar data={chartData} />
</div>

      

      {/* Orders Table */}
      <div className="orders-table">
        <h2>All Orders</h2>

        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.date}</td>
                  <td>₹ {(Number(order.total) || 0).toLocaleString()}</td>

                  <td>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(order.id, e.target.value)
                      }
                    >
                      <option value="Placed">Placed</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>

                  <td>
                  <button
  className="delete-btn"
  onClick={() => deleteOrder(order.id)}
>
  Delete
</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;