import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Package, ShoppingCart, Store, User, ImageIcon, AlertCircle } from "lucide-react";
import BuyerNavbar from "./BuyerNavbar";
import API from "../../services/api";

function ProductsPage({ buyer }) {
  const [products, setProducts] = useState([]);
  const [quantity, setQuantity] = useState({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const res = await API.get("/products/all");
    setProducts(res.data);
    setLoading(false);
  };

  const handleOrder = async (productId) => {
    const qty = quantity[productId];
    if (!qty || qty < 1) {
      setMessage("❌ Please enter quantity");
      setTimeout(() => setMessage(""), 3000);
      return;
    }
    
    try {
      await API.post("/orders/place", {
        productId: productId,
        buyerId: buyer.id,
        quantity: qty
      });
      setMessage("✅ Order placed successfully!");
      setTimeout(() => setMessage(""), 3000);
      loadProducts();
      setQuantity({...quantity, [productId]: ""});
    } catch (err) {
      setMessage("❌ " + (err.response?.data || "Order failed"));
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const handleQuantityChange = (productId, value) => {
    const product = products.find(p => p.id === productId);
    if (value === "" || value === 0) {
      setQuantity({...quantity, [productId]: ""});
    } else if (value > 0 && value <= product.quantity) {
      setQuantity({...quantity, [productId]: value});
    }
  };

  const incrementQuantity = (productId) => {
    const product = products.find(p => p.id === productId);
    const currentQty = quantity[productId] || 0;
    if (currentQty < product.quantity) {
      setQuantity({...quantity, [productId]: currentQty + 1});
    }
  };

  const decrementQuantity = (productId) => {
    const currentQty = quantity[productId] || 0;
    if (currentQty > 1) {
      setQuantity({...quantity, [productId]: currentQty - 1});
    } else if (currentQty === 1) {
      setQuantity({...quantity, [productId]: ""});
    }
  };

  if (loading) return (
    <div style={styles.container}>
      <BuyerNavbar />
      <div style={styles.loading}>Loading fresh products...</div>
    </div>
  );

  return (
    <div style={styles.container}>
      <BuyerNavbar />
      <div style={styles.content}>
        <div style={styles.header}>
          <Store size={32} color="#F97316" />
          <h2 style={styles.title}>Fresh from Farm</h2>
        </div>
        
        {message && (
          <div style={message.includes("✅") ? styles.successMsg : styles.errorMsg}>
            {message}
          </div>
        )}

        {products.length === 0 ? (
          <div style={styles.empty}>
            <Package size={48} color="#ccc" />
            <p>No products available right now. Check back later!</p>
          </div>
        ) : (
          <div style={styles.grid}>
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                style={styles.card}
              >
                {/* Product Image - Using API endpoint */}
                <div style={styles.imageContainer}>
                  {product.imageUrl ? (
                    <img 
                      src={`http://localhost:9027/api/images/${product.imageUrl.replace('/uploads/', '')}`} 
                      alt={product.name}
                      style={styles.productImage}
                    />
                  ) : (
                    <div style={styles.placeholderImage}>
                      <ImageIcon size={48} color="#ccc" />
                      <span style={styles.placeholderText}>No Image</span>
                    </div>
                  )}
                </div>

                <div style={styles.cardContent}>
                  <div style={styles.cardHeader}>
                    <h3 style={styles.productName}>{product.name}</h3>
                  </div>
                  
                  <p style={styles.price}>₹{product.price}</p>
                  
                  {/* Farmer Info */}
                  <div style={styles.farmerSection}>
                    <User size={16} color="#F97316" />
                    <span style={styles.farmerLabel}>Grown by:</span>
                    <span style={styles.farmerName}>{product.farmer?.name}</span>
                  </div>
                  
                  {/* Stock Display */}
                  {product.quantity > 0 ? (
                    <div style={styles.stockContainer}>
                      <div style={styles.stockIcon}>📦</div>
                      <div style={styles.stockInfo}>
                        <span style={styles.stockLabel}>Available Stock</span>
                        <span style={styles.stockValue}>{product.quantity} units</span>
                      </div>
                    </div>
                  ) : (
                    <div style={styles.outOfStockContainer}>
                      <AlertCircle size={28} color="#d32f2f" />
                      <div style={styles.outOfStockInfo}>
                        <span style={styles.outOfStockLabel}>OUT OF STOCK</span>
                        <span style={styles.outOfStockMessage}>Currently unavailable</span>
                      </div>
                    </div>
                  )}
                  
                  {product.quantity > 0 ? (
                    <div style={styles.orderSection}>
                      <div style={styles.quantityControl}>
                        <button 
                          onClick={() => decrementQuantity(product.id)}
                          style={styles.qtyBtn}
                          disabled={!quantity[product.id] || quantity[product.id] <= 1}
                        >
                          -
                        </button>
                        <input
                          type="number"
                          placeholder="Qty"
                          value={quantity[product.id] || ""}
                          onChange={(e) => handleQuantityChange(product.id, parseInt(e.target.value))}
                          style={styles.qtyInput}
                        />
                        <button 
                          onClick={() => incrementQuantity(product.id)}
                          style={styles.qtyBtn}
                          disabled={quantity[product.id] >= product.quantity}
                        >
                          +
                        </button>
                      </div>
                      <button 
                        onClick={() => handleOrder(product.id)}
                        style={styles.buyBtn}
                      >
                        <ShoppingCart size={16} /> Buy Now
                      </button>
                    </div>
                  ) : (
                    <div style={styles.disabledOrder}>
                      <button disabled style={styles.disabledBtn}>
                        <ShoppingCart size={16} /> Not Available
                      </button>
                    </div>
                  )}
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
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "2rem",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "32px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#1a2e1a",
    margin: 0,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
    gap: "28px",
  },
  card: {
    background: "white",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    transition: "transform 0.3s",
    border: "1px solid rgba(249,115,22,0.1)",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
    },
  },
  imageContainer: {
    width: "100%",
    height: "200px",
    backgroundColor: "#f9faf9",
    overflow: "hidden",
  },
  productImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  placeholderImage: {
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    backgroundColor: "#f9faf9",
  },
  placeholderText: {
    fontSize: "12px",
    color: "#999",
  },
  cardContent: {
    padding: "20px",
  },
  cardHeader: {
    marginBottom: "12px",
  },
  productName: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#1a2e1a",
    margin: 0,
  },
  price: {
    fontSize: "28px",
    fontWeight: "800",
    color: "#F97316",
    marginBottom: "12px",
  },
  farmerSection: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#FFF7ED",
    padding: "10px 12px",
    borderRadius: "12px",
    marginBottom: "16px",
  },
  farmerLabel: {
    fontSize: "13px",
    color: "#4a5b4a",
    fontWeight: "500",
  },
  farmerName: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#EA580C",
  },
  stockContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "#e8f5e8",
    padding: "16px",
    borderRadius: "14px",
    marginBottom: "20px",
    border: "1px solid #c8e6c9",
  },
  stockIcon: {
    fontSize: "32px",
  },
  stockInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  stockLabel: {
    fontSize: "12px",
    color: "#2E7D32",
    fontWeight: "500",
    letterSpacing: "0.5px",
  },
  stockValue: {
    fontSize: "24px",
    fontWeight: "800",
    color: "#2E7D32",
  },
  outOfStockContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "#ffebee",
    padding: "16px",
    borderRadius: "14px",
    marginBottom: "20px",
    border: "1px solid #ffcdd2",
  },
  outOfStockInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  outOfStockLabel: {
    fontSize: "18px",
    fontWeight: "800",
    color: "#d32f2f",
    letterSpacing: "1px",
  },
  outOfStockMessage: {
    fontSize: "12px",
    color: "#d32f2f",
  },
  orderSection: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
    marginTop: "16px",
  },
  quantityControl: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#f5f5f5",
    borderRadius: "12px",
    padding: "4px",
  },
  qtyBtn: {
    width: "36px",
    height: "36px",
    background: "white",
    border: "1px solid #FED7AA",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "20px",
    fontWeight: "bold",
    color: "#F97316",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s",
  },
  qtyInput: {
    width: "65px",
    padding: "8px 4px",
    border: "1px solid #FED7AA",
    borderRadius: "8px",
    fontSize: "16px",
    textAlign: "center",
    background: "white",
  },
  buyBtn: {
    flex: 1,
    background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
    color: "white",
    border: "none",
    padding: "12px 16px",
    borderRadius: "12px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontSize: "15px",
    fontWeight: "600",
    transition: "all 0.3s",
  },
  disabledOrder: {
    marginTop: "16px",
  },
  disabledBtn: {
    width: "100%",
    background: "#e0e0e0",
    color: "#999",
    border: "none",
    padding: "12px 16px",
    borderRadius: "12px",
    cursor: "not-allowed",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontSize: "15px",
    fontWeight: "600",
  },
  empty: {
    textAlign: "center",
    padding: "60px",
    background: "white",
    borderRadius: "16px",
    color: "#999",
  },
  loading: {
    textAlign: "center",
    padding: "60px",
    fontSize: "18px",
    color: "#F97316",
  },
  successMsg: {
    background: "#e8f5e8",
    color: "#2E7D32",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "20px",
    textAlign: "center",
  },
  errorMsg: {
    background: "#ffebee",
    color: "#d32f2f",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "20px",
    textAlign: "center",
  },
};

export default ProductsPage;