import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Sprout, Package, DollarSign, Box, Plus, Image } from "lucide-react";
import FarmerNavbar from "./FarmerNavbar";
import API from "../../services/api";

function AddProduct({ farmer }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [image, setImage] = useState(null);  // ← ADD THIS LINE
  const [imagePreview, setImagePreview] = useState("");  // ← ADD THIS LINE
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !price || !quantity) {
      setMessage("Please fill all fields");
      return;
    }

    setLoading(true);
    
    // Create FormData for file upload
    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("quantity", quantity);
    if (image) {
      formData.append("image", image);
    }

    try {
      await API.post(`/products/add/${farmer.id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setMessage("Product added successfully!");
      setTimeout(() => {
        navigate("/farmer/products");
      }, 1500);
    } catch (error) {
      console.error("Error:", error);
      setMessage("Error adding product");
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
            <Sprout size={40} color="#2E7D32" />
            <h2 style={styles.title}>Add New Product</h2>
            <p style={styles.subtitle}>List your farm products for buyers</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={styles.inputGroup}>
              <Package size={20} style={styles.inputIcon} />
              <input
                type="text"
                placeholder="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <DollarSign size={20} style={styles.inputIcon} />
              <input
                type="number"
                step="0.01"
                placeholder="Price (₹)"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <Box size={20} style={styles.inputIcon} />
              <input
                type="number"
                placeholder="Quantity (kg/pieces)"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                style={styles.input}
                required
              />
            </div>

            {/* Image Upload */}
            <div style={styles.imageUpload}>
              <label style={styles.imageLabel}>
                <Image size={20} /> Upload Product Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={styles.hiddenInput}
                />
              </label>
              {imagePreview && (
                <div style={styles.imagePreview}>
                  <img src={imagePreview} alt="Preview" style={styles.previewImg} />
                </div>
              )}
            </div>

            {message && (
              <p style={message.includes("success") ? styles.success : styles.error}>
                {message}
              </p>
            )}

            <button type="submit" disabled={loading} style={styles.button}>
              {loading ? "Adding..." : "Add Product"}
              <Plus size={18} />
            </button>
          </form>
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
    padding: "20px",
  },
  card: {
    background: "white",
    borderRadius: "24px",
    padding: "40px",
    width: "100%",
    maxWidth: "500px",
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
    outline: "none",
  },
  imageUpload: {
    marginBottom: "20px",
  },
  imageLabel: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "12px",
    border: "2px dashed #e0e8e0",
    borderRadius: "12px",
    cursor: "pointer",
    color: "#2E7D32",
    fontWeight: "500",
  },
  hiddenInput: {
    display: "none",
  },
  imagePreview: {
    marginTop: "12px",
    textAlign: "center",
  },
  previewImg: {
    maxWidth: "100%",
    maxHeight: "150px",
    borderRadius: "12px",
    objectFit: "cover",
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
    marginTop: "10px",
  },
  error: {
    color: "#d32f2f",
    fontSize: "14px",
    marginBottom: "16px",
    textAlign: "center",
  },
  success: {
    color: "#2E7D32",
    fontSize: "14px",
    marginBottom: "16px",
    textAlign: "center",
  },
};

export default AddProduct;