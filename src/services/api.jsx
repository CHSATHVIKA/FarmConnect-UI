import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:9027/api'
}
);
// Add these new API calls
export const getFarmerOrders = (farmerId) => API.get(`/orders/farmer/${farmerId}`);
export const getBuyerOrders = (buyerId) => API.get(`/orders/buyer/${buyerId}`);
export default API;