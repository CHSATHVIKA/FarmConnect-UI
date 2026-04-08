import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Mail, Phone, Lock, Eye, EyeOff, Sprout, ArrowLeft } from "lucide-react";
import API from "../services/api";

function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "BUYER",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone) => {
    const re = /^[0-9]{10}$/;
    return re.test(phone);
  };

  const validatePassword = (password) => {
    return password.length >= 6 && /[0-9]/.test(password) && /[a-zA-Z]/.test(password);
  };

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
    // Clear error for this field when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!user.name.trim()) {
      newErrors.name = "Name is required";
    } else if (user.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!user.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(user.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!user.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!validatePhone(user.phone)) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }

    if (!user.password) {
      newErrors.password = "Password is required";
    } else if (!validatePassword(user.password)) {
      newErrors.password = "Password must be at least 6 characters with letters and numbers";
    }

    if (!user.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (user.password !== user.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const { confirmPassword, ...userData } = user;
      await API.post("/users/register", userData);
      alert("Registered Successfully!");
      navigate("/login");
    } catch (err) {
      setErrors({ submit: err.response?.data || "Registration failed. Email may already exist." });
    } finally {
      setLoading(false);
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

      {/* Register Card */}
      <div style={styles.cardWrapper}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={styles.card}
        >
          <div style={styles.header}>
            <Sprout size={40} color="#2E7D32" />
            <h2 style={styles.title}>Create Account</h2>
            <p style={styles.subtitle}>Join FarmConnect today</p>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div style={styles.inputGroup}>
              <User size={20} style={styles.inputIcon} />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={user.name}
                onChange={handleChange}
                style={{...styles.input, borderColor: errors.name ? "#d32f2f" : "#e0e8e0"}}
                required
              />
              {errors.name && <p style={styles.errorText}>{errors.name}</p>}
            </div>

            {/* Email */}
            <div style={styles.inputGroup}>
              <Mail size={20} style={styles.inputIcon} />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={user.email}
                onChange={handleChange}
                style={{...styles.input, borderColor: errors.email ? "#d32f2f" : "#e0e8e0"}}
                required
              />
              {errors.email && <p style={styles.errorText}>{errors.email}</p>}
            </div>

            {/* Phone */}
            <div style={styles.inputGroup}>
              <Phone size={20} style={styles.inputIcon} />
              <input
                type="tel"
                name="phone"
                placeholder="Phone number (10 digits)"
                value={user.phone}
                onChange={handleChange}
                style={{...styles.input, borderColor: errors.phone ? "#d32f2f" : "#e0e8e0"}}
                required
              />
              {errors.phone && <p style={styles.errorText}>{errors.phone}</p>}
            </div>

            {/* Password */}
            <div style={styles.inputGroup}>
              <Lock size={20} style={styles.inputIcon} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password (min 6 chars, letters & numbers)"
                value={user.password}
                onChange={handleChange}
                style={{...styles.input, borderColor: errors.password ? "#d32f2f" : "#e0e8e0"}}
                required
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
              {errors.password && <p style={styles.errorText}>{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div style={styles.inputGroup}>
              <Lock size={20} style={styles.inputIcon} />
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={user.confirmPassword}
                onChange={handleChange}
                style={{...styles.input, borderColor: errors.confirmPassword ? "#d32f2f" : "#e0e8e0"}}
                required
              />
              <span
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                style={styles.eyeIcon}
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
              {errors.confirmPassword && <p style={styles.errorText}>{errors.confirmPassword}</p>}
            </div>

            {/* Role Selection */}
            <div style={styles.roleGroup}>
              <label style={styles.radioLabel}>
                <input
                  type="radio"
                  name="role"
                  value="FARMER"
                  checked={user.role === "FARMER"}
                  onChange={handleChange}
                  style={styles.radio}
                />
                <span>Farmer</span>
              </label>
              <label style={styles.radioLabel}>
                <input
                  type="radio"
                  name="role"
                  value="BUYER"
                  checked={user.role === "BUYER"}
                  onChange={handleChange}
                  style={styles.radio}
                />
                <span>Buyer</span>
              </label>
            </div>

            {errors.submit && <p style={styles.submitError}>{errors.submit}</p>}

            <button
              type="submit"
              disabled={loading}
              style={styles.button}
            >
              {loading ? "Creating account..." : "Register"}
            </button>
          </form>

          <p style={styles.footerText}>
            Already have an account?{" "}
            <span onClick={() => navigate("/login")} style={styles.link}>
              Login here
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
    maxWidth: "480px",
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
  eyeIcon: {
    position: "absolute",
    right: "14px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    color: "#4a5b4a",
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
  roleGroup: {
    display: "flex",
    gap: "24px",
    marginBottom: "24px",
    justifyContent: "center",
  },
  radioLabel: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
    color: "#1a2e1a",
    fontWeight: "500",
  },
  radio: {
    width: "18px",
    height: "18px",
    cursor: "pointer",
    accentColor: "#2E7D32",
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

export default Register;