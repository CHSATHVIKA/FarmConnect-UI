import { useNavigate, useLocation } from "react-router-dom";
import { ShoppingBag, Store, Package, User } from "lucide-react";

function BuyerNavbar() {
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
      <div style={styles.logo} onClick={() => navigate("/buyer")}>
        <Store size={28} />
        <span>FarmConnect</span>
      </div>
      <div style={styles.navLinks}>
        <button
          onClick={() => navigate("/buyer")}
          style={isActive("/buyer") ? styles.navBtnActive : styles.navBtn}
        >
          Home
        </button>
        <button
          onClick={() => navigate("/buyer/products")}
          style={isActive("/buyer/products") ? styles.navBtnActive : styles.navBtn}
        >
          <ShoppingBag size={16} /> Shop
        </button>
        <button
          onClick={() => navigate("/buyer/orders")}
          style={isActive("/buyer/orders") ? styles.navBtnActive : styles.navBtn}
        >
          <Package size={16} /> My Orders
        </button>
        <button
          onClick={() => navigate("/buyer/profile")}
          style={isActive("/buyer/profile") ? styles.navBtnActive : styles.navBtn}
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
    background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "1.3rem",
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
    background: "rgba(255,255,255,0.25)",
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

export default BuyerNavbar;