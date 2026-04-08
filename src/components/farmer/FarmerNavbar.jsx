import { useNavigate, useLocation } from "react-router-dom";
import { Sprout, Plus, Package, ShoppingCart, User } from "lucide-react";

function FarmerNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo} onClick={() => navigate("/farmer")}>
        <Sprout size={28} />
        <span>FarmConnect</span>
      </div>
      <div style={styles.navLinks}>
        <button
          onClick={() => navigate("/farmer")}
          style={isActive("/farmer") ? styles.navBtnActive : styles.navBtn}
        >
          Home
        </button>
        <button
          onClick={() => navigate("/farmer/add-product")}
          style={isActive("/farmer/add-product") ? styles.navBtnActive : styles.navBtn}
        >
          <Plus size={16} /> Add Product
        </button>
        <button
          onClick={() => navigate("/farmer/products")}
          style={isActive("/farmer/products") ? styles.navBtnActive : styles.navBtn}
        >
          <Package size={16} /> My Products
        </button>
        <button
          onClick={() => navigate("/farmer/orders")}
          style={isActive("/farmer/orders") ? styles.navBtnActive : styles.navBtn}
        >
          <ShoppingCart size={16} /> Orders
        </button>
        <button
          onClick={() => navigate("/farmer/profile")}
          style={isActive("/farmer/profile") ? styles.navBtnActive : styles.navBtn}
        >
          <User size={16} /> Profile
        </button>
        <button onClick={logout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    background: "#2E7D32",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 100,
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
  navLinks: {
    display: "flex",
    gap: "1rem",
    alignItems: "center",
    flexWrap: "wrap",
  },
  navBtn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 16px",
    background: "transparent",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
    fontSize: "0.9rem",
    fontWeight: "500",
    transition: "all 0.3s",
  },
  navBtnActive: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 16px",
    background: "rgba(255,255,255,0.2)",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
    fontSize: "0.9rem",
    fontWeight: "500",
  },
  logoutBtn: {
    padding: "8px 20px",
    background: "transparent",
    border: "1px solid white",
    borderRadius: "40px",
    color: "white",
    cursor: "pointer",
    fontSize: "0.9rem",
    fontWeight: "500",
    marginLeft: "8px",
    transition: "all 0.3s",
  },
};

export default FarmerNavbar;