import { Routes, Route, useNavigate } from "react-router-dom";
import FarmerHome from "./farmer/FarmerHome";
import AddProduct from "./farmer/AddProduct";
import MyProductsPage from "./farmer/MyProductsPage";
import OrdersPage from "./farmer/OrdersPage";
import ProfilePage from "./farmer/ProfilePage";

function FarmerDashboard({ farmer }) {
  const navigate = useNavigate();

  // If farmer is not logged in, redirect
  if (!farmer) {
    navigate("/login");
    return null;
  }

  return (
    <div style={styles.container}>
      <Routes>
        <Route path="/" element={<FarmerHome farmer={farmer} />} />
        <Route path="add-product" element={<AddProduct farmer={farmer} />} />
        <Route path="products" element={<MyProductsPage farmer={farmer} />} />
        <Route path="orders" element={<OrdersPage farmer={farmer} />} />
        <Route path="profile" element={<ProfilePage farmer={farmer} />} />
      </Routes>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f5f5f5",
  },
};

export default FarmerDashboard;