import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Package, Edit, Trash2, Plus, ImageIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import FarmerNavbar from "./FarmerNavbar";
import API from "../../services/api";

function MyProductsPage({ farmer }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const navigate = useNavigate();

  const loadProducts = async () => {
    const res = await API.get("/products/all");
    const myProducts = res.data.filter(p => p.farmer?.id === farmer.id);
    setProducts(myProducts);
    setLoading(false);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete this product?")) {
      await API.delete(`/products/delete/${id}`);
      loadProducts();
    }
  };

  const handleUpdate = async (id, updatedProduct) => {
    const formData = new FormData();
    formData.append("name", updatedProduct.name);
    formData.append("price", updatedProduct.price);
    formData.append("quantity", updatedProduct.quantity);
    
    await API.put(`/products/update/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    setEditingProduct(null);
    loadProducts();
  };

  if (loading) return (
    <div style={styles.container}>
      <FarmerNavbar />
      <div style={styles.loading}>Loading...</div>
    </div>
  );

  return (
    <div style={styles.container}>
      <FarmerNavbar />
      <div style={styles.content}>
        <div style={styles.header}>
          <h2 style={styles.title}>My Products</h2>
          <button onClick={() => navigate("/farmer/add-product")} style={styles.addBtn}>
            <Plus size={18} /> Add Product
          </button>
        </div>

        {products.length === 0 ? (
          <div style={styles.empty}>
            <Package size={48} color="#ccc" />
            <p>No products yet. Click "Add Product" to get started!</p>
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
                {/* Product Image */}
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
                  {editingProduct?.id === product.id ? (
                    <div style={styles.editMode}>
                      <input
                        type="text"
                        value={editingProduct.name}
                        onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                        style={styles.editInput}
                        placeholder="Product Name"
                      />
                      <input
                        type="number"
                        value={editingProduct.price}
                        onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
                        style={styles.editInput}
                        placeholder="Price"
                      />
                      <input
                        type="number"
                        value={editingProduct.quantity}
                        onChange={(e) => setEditingProduct({ ...editingProduct, quantity: e.target.value })}
                        style={styles.editInput}
                        placeholder="Quantity"
                      />
                      <div style={styles.editActions}>
                        <button onClick={() => handleUpdate(product.id, editingProduct)} style={styles.saveBtn}>
                          Save
                        </button>
                        <button onClick={() => setEditingProduct(null)} style={styles.cancelBtn}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3 style={styles.productName}>{product.name}</h3>
                      <p style={styles.price}>₹{product.price}</p>
                      <p style={styles.stock}>Stock: {product.quantity} units</p>
                      <div style={styles.cardFooter}>
                        <button onClick={() => setEditingProduct(product)} style={styles.editBtn}>
                          <Edit size={16} /> Edit
                        </button>
                        <button onClick={() => handleDelete(product.id)} style={styles.deleteBtn}>
                          <Trash2 size={16} /> Delete
                        </button>
                      </div>
                    </>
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
    background: "#f5f5f5",
  },
  content: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "2rem",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "32px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#1a2e1a",
  },
  addBtn: {
    background: "#2E7D32",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "40px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
    fontWeight: "500",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
    gap: "24px",
  },
  card: {
    background: "white",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    transition: "transform 0.3s",
  },
  imageContainer: {
    width: "100%",
    height: "180px",
    backgroundColor: "#f5f5f5",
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
    color: "#ccc",
  },
  cardContent: {
    padding: "20px",
  },
  productName: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#1a2e1a",
    marginBottom: "8px",
  },
  price: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#2E7D32",
    marginBottom: "4px",
  },
  stock: {
    color: "#4a5b4a",
    fontSize: "14px",
    marginBottom: "16px",
  },
  cardFooter: {
    display: "flex",
    gap: "12px",
  },
  editBtn: {
    flex: 1,
    background: "#FFA000",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "8px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
  },
  deleteBtn: {
    flex: 1,
    background: "#d32f2f",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "8px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
  },
  editMode: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  editInput: {
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "8px",
  },
  editActions: {
    display: "flex",
    gap: "12px",
  },
  saveBtn: {
    flex: 1,
    background: "#2E7D32",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  cancelBtn: {
    flex: 1,
    background: "#ccc",
    color: "#333",
    border: "none",
    padding: "8px",
    borderRadius: "8px",
    cursor: "pointer",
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
    color: "#4a5b4a",
  },
};

export default MyProductsPage;