import { motion } from "framer-motion";
import { Sprout, TrendingUp, Users, Calendar } from "lucide-react";
import FarmerNavbar from "./FarmerNavbar";

function FarmerHome({ farmer }) {
  const quotes = [
    {
      text: "The farmer is the only man in our economy who buys everything at retail, sells everything at wholesale, and pays the freight both ways.",
      author: "John F. Kennedy"
    },
    {
      text: "Agriculture is our wisest pursuit, because it will in the end contribute most to real wealth, good morals, and happiness.",
      author: "Thomas Jefferson"
    }
  ];

  const tips = [
    "Use organic fertilizers for better soil health",
    "Rotate crops to maintain soil nutrients",
    "Water early morning or late evening to reduce evaporation",
    "Connect with local buyers for better prices"
  ];

  const seasons = {
    Kharif: "June-October | Rice, Maize, Cotton",
    Rabi: "October-March | Wheat, Mustard, Gram"
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <FarmerNavbar />

      {/* Main Content */}
      <div style={styles.content}>
        {/* Welcome Card */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={styles.welcomeCard}
        >
          <Sprout size={48} color="#2E7D32" />
          <h2 style={styles.welcomeTitle}>Good Morning, {farmer?.name}! 🌾</h2>
          <p style={styles.welcomeQuote}>"{quotes[0].text}"</p>
          <p style={styles.welcomeAuthor}>— {quotes[0].author}</p>
        </motion.div>

        {/* 3 Cards Row */}
        <div style={styles.row}>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            style={styles.smallCard}
          >
            <TrendingUp size={32} color="#2E7D32" />
            <h3 style={styles.cardTitle}>Quick Stats</h3>
            <p style={styles.cardText}>🌱 Products Listed: —</p>
            <p style={styles.cardText}>📦 Total Orders: —</p>
            <p style={styles.cardText}>⭐ Member since: 2025</p>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            style={styles.smallCard}
          >
            <Sprout size={32} color="#FFA000" />
            <h3 style={styles.cardTitle}>💡 Tip of the Day</h3>
            <p style={styles.cardText}>{tips[Math.floor(Math.random() * tips.length)]}</p>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={styles.smallCard}
          >
            <Calendar size={32} color="#2E7D32" />
            <h3 style={styles.cardTitle}>🌧️ Current Season</h3>
            <p style={styles.cardText}><strong>Kharif:</strong> {seasons.Kharif}</p>
            <p style={styles.cardText}><strong>Rabi:</strong> {seasons.Rabi}</p>
          </motion.div>
        </div>

        {/* Quote Card */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          style={styles.quoteCard}
        >
          <Users size={32} color="#fff" />
          <p style={styles.quoteText}>"{quotes[1].text}"</p>
          <p style={styles.quoteAuthor}>— {quotes[1].author}</p>
        </motion.div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f5f5f5",
  },
  content: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "2rem",
  },
  welcomeCard: {
    background: "white",
    borderRadius: "24px",
    padding: "40px",
    textAlign: "center",
    marginBottom: "30px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  },
  welcomeTitle: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#1a2e1a",
    marginTop: "16px",
    marginBottom: "16px",
  },
  welcomeQuote: {
    fontSize: "18px",
    color: "#4a5b4a",
    fontStyle: "italic",
    lineHeight: "1.6",
    maxWidth: "700px",
    margin: "0 auto",
  },
  welcomeAuthor: {
    fontSize: "14px",
    color: "#2E7D32",
    marginTop: "12px",
    fontWeight: "500",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "24px",
    marginBottom: "30px",
  },
  smallCard: {
    background: "white",
    borderRadius: "20px",
    padding: "24px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    transition: "transform 0.3s",
    cursor: "pointer",
  },
  cardTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#1a2e1a",
    marginTop: "12px",
    marginBottom: "16px",
  },
  cardText: {
    fontSize: "14px",
    color: "#4a5b4a",
    marginBottom: "8px",
    lineHeight: "1.5",
  },
  quoteCard: {
    background: "linear-gradient(135deg, #2E7D32 0%, #1B5E20 100%)",
    borderRadius: "24px",
    padding: "40px",
    textAlign: "center",
    color: "white",
  },
  quoteText: {
    fontSize: "20px",
    fontStyle: "italic",
    lineHeight: "1.6",
    maxWidth: "700px",
    margin: "16px auto",
  },
  quoteAuthor: {
    fontSize: "14px",
    opacity: "0.9",
    fontWeight: "500",
  },
};

export default FarmerHome;