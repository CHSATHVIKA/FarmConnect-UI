import { Routes, Route } from "react-router-dom";
import BuyerHome from "./buyer/BuyerHome";
import ProductsPage from "./buyer/ProductsPage";
import OrdersPage from "./buyer/OrdersPage";
import ProfilePage from "./buyer/ProfilePage";

function BuyerPage({ buyer }) {
  return (
    <div>
      <Routes>
        <Route path="/" element={<BuyerHome buyer={buyer} />} />
        <Route path="products" element={<ProductsPage buyer={buyer} />} />
        <Route path="orders" element={<OrdersPage buyer={buyer} />} />
        <Route path="profile" element={<ProfilePage buyer={buyer} />} />
      </Routes>
    </div>
  );
}

export default BuyerPage;