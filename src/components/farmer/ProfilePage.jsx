import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Sprout, Edit2, Save, X, Lock } from "lucide-react";
import FarmerNavbar from "./FarmerNavbar";
import API from "../../services/api";

function ProfilePage({ farmer }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: farmer?.name || "",
    phone: farmer?.phone || "",
    password: "",
    confirmPassword: ""
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage("");
  };

  const handleSave = async () => {
    // Validation
    if (!formData.name.trim()) {
      setMessage("Name is required");
      return;
    }
    
    if (formData.password && formData.password.length < 6) {
      setMessage("Password must be at least 6 characters");
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const updateData = {
        name: formData.name,
        phone: formData.phone
      };
      
      if (formData.password) {
        updateData.password = formData.password;
      }
      
      const res = await API.put(`/users/update/${farmer.id}`, updateData);
      
      // Update localStorage with new data
      const updatedUser = { ...farmer, name: res.data.name, phone: res.data.phone };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      
      setMessage("Profile updated successfully!");
      setIsEditing(false);
      
      // Clear password fields
      setFormData({ ...formData, password: "", confirmPassword: "" });
      
      // Reload page to reflect changes in navbar
      setTimeout(() => window.location.reload(), 1000);
      
    } catch (err) {
      setMessage("Error updating profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <FarmerNavbar />
      <div style={styles.content}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={styles.card}
        >
          <div style={styles.header}>
            <Sprout size={48} color="#2E7D32" />
            <h2 style={styles.title}>My Profile</h2>
            <p style={styles.subtitle}>Manage your account information</p>
          </div>

          {message && (
            <div style={message.includes("success") ? styles.successMsg : styles.errorMsg}>
              {message}
            </div>
          )}

          <div style={styles.info}>
            <div style={styles.infoRow}>
              <User size={20} color="#2E7D32" />
              <span style={styles.label}>Name</span>
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  style={styles.editInput}
                />
              ) : (
                <span style={styles.value}>{farmer?.name}</span>
              )}
            </div>

            <div style={styles.infoRow}>
              <Mail size={20} color="#2E7D32" />
              <span style={styles.label}>Email</span>
              <span style={styles.value}>{farmer?.email}</span>
            </div>

            <div style={styles.infoRow}>
              <Phone size={20} color="#2E7D32" />
              <span style={styles.label}>Phone</span>
              {isEditing ? (
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  style={styles.editInput}
                />
              ) : (
                <span style={styles.value}>{farmer?.phone || "Not added"}</span>
              )}
            </div>

            <div style={styles.infoRow}>
              <Sprout size={20} color="#2E7D32" />
              <span style={styles.label}>Role</span>
              <span style={styles.roleBadge}>{farmer?.role}</span>
            </div>

            {isEditing && (
              <>
                <div style={styles.divider} />
                
                <div style={styles.infoRow}>
                  <Lock size={20} color="#2E7D32" />
                  <span style={styles.label}>New Password</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Leave blank to keep current"
                    style={styles.editInput}
                  />
                </div>

                <div style={styles.infoRow}>
                  <Lock size={20} color="#2E7D32" />
                  <span style={styles.label}>Confirm Password</span>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm new password"
                    style={styles.editInput}
                  />
                </div>
                
                <div style={styles.showPasswordRow}>
                  <label style={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={showPassword}
                      onChange={() => setShowPassword(!showPassword)}
                      style={styles.checkbox}
                    />
                    Show passwords
                  </label>
                </div>
              </>
            )}
          </div>

          <div style={styles.buttonGroup}>
            {isEditing ? (
              <>
                <button onClick={handleSave} disabled={loading} style={styles.saveBtn}>
                  <Save size={18} /> {loading ? "Saving..." : "Save Changes"}
                </button>
                <button onClick={() => {
                  setIsEditing(false);
                  setFormData({
                    name: farmer?.name,
                    phone: farmer?.phone || "",
                    password: "",
                    confirmPassword: ""
                  });
                  setMessage("");
                }} style={styles.cancelBtn}>
                  <X size={18} /> Cancel
                </button>
              </>
            ) : (
              <button onClick={() => setIsEditing(true)} style={styles.editBtn}>
                <Edit2 size={18} /> Edit Profile
              </button>
            )}
          </div>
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
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "calc(100vh - 70px)",
    padding: "2rem",
  },
  card: {
    background: "white",
    borderRadius: "24px",
    padding: "40px",
    width: "100%",
    maxWidth: "550px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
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
  info: {
    marginBottom: "24px",
  },
  infoRow: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    padding: "14px 0",
    borderBottom: "1px solid #f0f0f0",
  },
  label: {
    fontWeight: "600",
    color: "#1a2e1a",
    width: "110px",
    fontSize: "14px",
  },
  value: {
    color: "#4a5b4a",
    flex: 1,
    fontSize: "15px",
  },
  roleBadge: {
    background: "#e8f5e8",
    color: "#2E7D32",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
  },
  editInput: {
    flex: 1,
    padding: "8px 12px",
    border: "1px solid #e0e8e0",
    borderRadius: "8px",
    fontSize: "14px",
    fontFamily: "inherit",
    outline: "none",
    transition: "all 0.3s",
  },
  divider: {
    height: "1px",
    background: "#e0e8e0",
    margin: "16px 0",
  },
  showPasswordRow: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: "8px",
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "12px",
    color: "#666",
    cursor: "pointer",
  },
  checkbox: {
    cursor: "pointer",
  },
  buttonGroup: {
    display: "flex",
    gap: "12px",
    marginTop: "24px",
  },
  editBtn: {
    width: "100%",
    padding: "12px",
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
  },
  saveBtn: {
    flex: 1,
    padding: "12px",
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
  },
  cancelBtn: {
    flex: 1,
    padding: "12px",
    background: "#f5f5f5",
    color: "#666",
    border: "1px solid #ddd",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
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

export default ProfilePage;