import { motion } from "framer-motion";
import { ShoppingBag, Star, Truck, TrendingUp, Users, Sparkles } from "lucide-react";
import BuyerNavbar from "./BuyerNavbar";

function BuyerHome({ buyer }) {
  const features = [
    {
      icon: <Truck size={28} />,
      title: "Fresh Delivery",
      desc: "Farm-fresh produce delivered to your doorstep"
    },
    {
      icon: <Star size={28} />,
      title: "Premium Quality",
      desc: "Handpicked, organic, and chemical-free products"
    },
    {
      icon: <TrendingUp size={28} />,
      title: "Best Prices",
      desc: "Direct from farmers, no middlemen"
    }
  ];

  const categories = [
    { name: "Fresh Vegetables", emoji: "🥬", color: "#F97316" },
    { name: "Organic Fruits", emoji: "🍎", color: "#EA580C" },
    { name: "Grains & Pulses", emoji: "🌾", color: "#FDBA74" },
    { name: "Dairy Products", emoji: "🥛", color: "#FED7AA" }
  ];

  return (
    <div style={styles.container}>
      <BuyerNavbar />

      <div style={styles.content}>
        {/* Hero Banner */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={styles.heroCard}
        >
          <div style={styles.heroContent}>
            <div>
              <Sparkles size={32} color="#F97316" />
              <h2 style={styles.heroTitle}>Welcome back, {buyer?.name}! 🛍️</h2>
              <p style={styles.heroSubtitle}>Discover fresh, organic products directly from local farmers</p>
              <button onClick={() => window.location.href = "/buyer/products"} style={styles.shopBtn}>
                Start Shopping <ShoppingBag size={18} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Features Row */}
        <div style={styles.row}>
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 * (index + 1), duration: 0.5 }}
              style={styles.featureCard}
            >
              <div style={styles.featureIcon}>{feature.icon}</div>
              <h3 style={styles.featureTitle}>{feature.title}</h3>
              <p style={styles.featureDesc}>{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Categories Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          style={styles.categoriesSection}
        >
          <h3 style={styles.sectionTitle}>Shop by Category</h3>
          <div style={styles.categoriesGrid}>
            {categories.map((cat, index) => (
              <div key={index} style={{...styles.categoryCard, background: cat.color}}>
                <span style={styles.categoryEmoji}>{cat.emoji}</span>
                <span style={styles.categoryName}>{cat.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quote Card */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          style={styles.quoteCard}
        >
          <Users size={32} color="#F97316" />
          <p style={styles.quoteText}>"When you buy from farmers, you're not just getting fresh food, you're supporting a dream."</p>
          <p style={styles.quoteAuthor}>— Support Local Farming</p>
        </motion.div>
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
  heroCard: {
    background: "linear-gradient(135deg, #FFFFFF 0%, #FEF3C7 100%)",
    borderRadius: "32px",
    padding: "48px",
    marginBottom: "40px",
    boxShadow: "0 10px 30px rgba(249,115,22,0.1)",
    border: "1px solid rgba(249,115,22,0.2)",
  },
  heroContent: {
    textAlign: "center",
  },
  heroTitle: {
    fontSize: "32px",
    fontWeight: "800",
    color: "#1a2e1a",
    marginTop: "16px",
    marginBottom: "12px",
  },
  heroSubtitle: {
    fontSize: "18px",
    color: "#4a5b4a",
    marginBottom: "28px",
  },
  shopBtn: {
    background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
    color: "white",
    border: "none",
    padding: "14px 32px",
    borderRadius: "40px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    transition: "all 0.3s",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "24px",
    marginBottom: "48px",
  },
  featureCard: {
    background: "white",
    borderRadius: "20px",
    padding: "28px",
    textAlign: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
    transition: "transform 0.3s",
    cursor: "pointer",
    border: "1px solid rgba(249,115,22,0.1)",
  },
  featureIcon: {
    color: "#F97316",
    marginBottom: "16px",
  },
  featureTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#1a2e1a",
    marginBottom: "8px",
  },
  featureDesc: {
    fontSize: "14px",
    color: "#4a5b4a",
    lineHeight: "1.5",
  },
  categoriesSection: {
    marginBottom: "48px",
  },
  sectionTitle: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#1a2e1a",
    marginBottom: "24px",
    textAlign: "center",
  },
  categoriesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "16px",
  },
  categoryCard: {
    padding: "20px",
    borderRadius: "16px",
    textAlign: "center",
    cursor: "pointer",
    transition: "transform 0.3s",
    color: "white",
  },
  categoryEmoji: {
    fontSize: "32px",
    display: "block",
    marginBottom: "8px",
  },
  categoryName: {
    fontSize: "14px",
    fontWeight: "600",
  },
  quoteCard: {
    background: "white",
    borderRadius: "24px",
    padding: "40px",
    textAlign: "center",
    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
    border: "1px solid rgba(249,115,22,0.2)",
  },
  quoteText: {
    fontSize: "20px",
    fontStyle: "italic",
    color: "#1a2e1a",
    lineHeight: "1.6",
    maxWidth: "700px",
    margin: "16px auto",
  },
  quoteAuthor: {
    fontSize: "14px",
    color: "#F97316",
    fontWeight: "500",
  },
};

export default BuyerHome;