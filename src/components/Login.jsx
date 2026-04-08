import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, LogIn, Sprout, ArrowLeft } from "lucide-react";
import API from "../services/api";

function Login({ setUser }) {
  const [data, setData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!data.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(data.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!data.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await API.post("/users/login", data);
    const user = res.data;
    localStorage.setItem("user", JSON.stringify(user)); // ← This line must be there
    setUser(user);
    navigate(user.role === "FARMER" ? "/farmer" : "/buyer");
  } catch (err) {
    setError("Invalid email or password");
  }
};

  return (
    <div style={styles.container}>
      {/* Green Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.logo}>
          <Sprout size={28} />
          <span>FarmConnect</span>
        </div>
        <button onClick={() => navigate("/")} style={styles.backBtn}>
          <ArrowLeft size={18} /> Back to Home
        </button>
      </nav>

      {/* Login Card */}
      <div style={styles.cardWrapper}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={styles.card}
        >
          <div style={styles.header}>
            <Sprout size={40} color="#2E7D32" />
            <h2 style={styles.title}>Welcome Back</h2>
            <p style={styles.subtitle}>Login to your FarmConnect account</p>
          </div>

          <form onSubmit={handleLogin}>
            <div style={styles.inputGroup}>
              <Mail size={20} style={styles.inputIcon} />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={data.email}
                onChange={handleChange}
                style={{...styles.input, borderColor: errors.email ? "#d32f2f" : "#e0e8e0"}}
                required
              />
              {errors.email && <p style={styles.errorText}>{errors.email}</p>}
            </div>

            <div style={styles.inputGroup}>
              <Lock size={20} style={styles.inputIcon} />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={data.password}
                onChange={handleChange}
                style={{...styles.input, borderColor: errors.password ? "#d32f2f" : "#e0e8e0"}}
                required
              />
              {errors.password && <p style={styles.errorText}>{errors.password}</p>}
            </div>

            {errors.submit && <p style={styles.submitError}>{errors.submit}</p>}

            <button
              type="submit"
              disabled={loading}
              style={styles.button}
            >
              {loading ? "Logging in..." : "Login"}
              <LogIn size={18} />
            </button>
          </form>

          <p style={styles.footerText}>
            Don't have an account?{" "}
            <span onClick={() => navigate("/register")} style={styles.link}>
              Register here
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    background: "#2E7D32",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "1.5rem",
    fontWeight: "bold",
    color: "white",
    cursor: "pointer",
  },
  backBtn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 20px",
    background: "transparent",
    border: "1px solid white",
    borderRadius: "40px",
    color: "white",
    cursor: "pointer",
    fontSize: "0.9rem",
    fontWeight: "500",
  },
  cardWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "calc(100vh - 70px)",
    padding: "20px",
  },
  card: {
    background: "white",
    borderRadius: "24px",
    padding: "40px",
    width: "100%",
    maxWidth: "450px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
  },
  header: {
    textAlign: "center",
    marginBottom: "32px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#1a2e1a",
    marginTop: "12px",
    marginBottom: "8px",
  },
  subtitle: {
    color: "#4a5b4a",
    fontSize: "14px",
  },
  inputGroup: {
    position: "relative",
    marginBottom: "20px",
  },
  inputIcon: {
    position: "absolute",
    left: "14px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#2E7D32",
  },
  input: {
    width: "100%",
    padding: "14px 14px 14px 45px",
    border: "1px solid #e0e8e0",
    borderRadius: "12px",
    fontSize: "16px",
    fontFamily: "inherit",
    transition: "all 0.3s",
    outline: "none",
  },
  errorText: {
    color: "#d32f2f",
    fontSize: "12px",
    marginTop: "4px",
    marginLeft: "12px",
  },
  submitError: {
    color: "#d32f2f",
    fontSize: "14px",
    marginBottom: "16px",
    textAlign: "center",
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "#2E7D32",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    transition: "all 0.3s",
    marginTop: "10px",
  },
  footerText: {
    textAlign: "center",
    marginTop: "24px",
    color: "#4a5b4a",
    fontSize: "14px",
  },
  link: {
    color: "#2E7D32",
    fontWeight: "600",
    cursor: "pointer",
    textDecoration: "none",
  },
};

export default Login;