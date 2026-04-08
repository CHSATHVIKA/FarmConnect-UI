import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Package, Calendar, IndianRupee, User, Clock } from "lucide-react";
import BuyerNavbar from "./BuyerNavbar";
import API from "../../services/api";

function OrdersPage({ buyer }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const res = await API.get(`/orders/buyer/${buyer.id}`);
      setOrders(res.data);
    } catch (err) {
      console.error("Error loading orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <BuyerNavbar />
        <div style={styles.loading}>Loading your orders...</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <BuyerNavbar />
      <div style={styles.content}>
        <div style={styles.header}>
          <Package size={36} color="#F97316" />
          <h2 style={styles.title}>My Orders</h2>
        </div>

        {orders.length === 0 ? (
          <div style={styles.empty}>
            <Package size={64} color="#ccc" />
            <p style={styles.emptyText}>No orders yet. Start shopping!</p>
          </div>
        ) : (
          <div style={styles.ordersList}>
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                style={styles.orderCard}
              >
                <div style={styles.orderHeader}>
                  <div>
                    <span style={styles.orderId}>Order #{order.id}</span>
                    <div style={styles.dateTime}>
                      <Clock size={14} color="#F97316" />
                      <span style={styles.orderDate}>{formatDate(order.orderDate)}</span>
                    </div>
                  </div>
                  <span style={styles.status}>✅ CONFIRMED</span>
                </div>
                
                <div style={styles.productInfo}>
                  <div style={styles.productImage}>
                    {order.product?.imageUrl ? (
                      <img 
                        src={`http://localhost:9027/api/images/${order.product.imageUrl.replace('/uploads/', '')}`}
                        alt={order.product.name}
                        style={styles.image}
                      />
                    ) : (
                      <Package size={40} color="#ccc" />
                    )}
                  </div>
                  <div style={styles.productDetails}>
                    <h3 style={styles.productName}>{order.product?.name}</h3>
                    <p style={styles.farmerName}>
                      <User size={16} /> {order.product?.farmer?.name}
                    </p>
                    <div style={styles.orderDetails}>
                      <span style={styles.quantity}>Quantity: {order.quantity} units</span>
                      <span style={styles.totalPrice}>
                        <IndianRupee size={16} /> {order.product?.price * order.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)",
  },
  content: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "2rem",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "40px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#1a2e1a",
    margin: 0,
  },
  ordersList: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  orderCard: {
    background: "white",
    borderRadius: "20px",
    padding: "24px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    border: "1px solid rgba(249,115,22,0.15)",
    transition: "transform 0.2s",
    "&:hover": {
      transform: "translateY(-2px)",
      boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
    },
  },
  orderHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingBottom: "16px",
    borderBottom: "1px solid #f0f0f0",
    marginBottom: "20px",
  },
  orderId: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#F97316",
  },
  dateTime: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginTop: "6px",
  },
  orderDate: {
    fontSize: "13px",
    color: "#999",
  },
  status: {
    background: "#e8f5e8",
    color: "#2E7D32",
    padding: "6px 16px",
    borderRadius: "30px",
    fontSize: "13px",
    fontWeight: "600",
  },
  productInfo: {
    display: "flex",
    gap: "20px",
  },
  productImage: {
    width: "100px",
    height: "100px",
    backgroundColor: "#f9faf9",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    flexShrink: 0,
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  productDetails: {
    flex: 1,
  },
  productName: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#1a2e1a",
    marginBottom: "8px",
  },
  farmerName: {
    fontSize: "15px",
    color: "#EA580C",
    marginBottom: "12px",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  orderDetails: {
    display: "flex",
    gap: "24px",
    marginTop: "8px",
  },
  quantity: {
    fontSize: "15px",
    color: "#4a5b4a",
    fontWeight: "500",
  },
  totalPrice: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#F97316",
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },
  empty: {
    textAlign: "center",
    padding: "80px",
    background: "white",
    borderRadius: "24px",
  },
  emptyText: {
    fontSize: "18px",
    color: "#999",
    marginTop: "16px",
  },
  loading: {
    textAlign: "center",
    padding: "80px",
    fontSize: "18px",
    color: "#F97316",
  },
};

export default OrdersPage;