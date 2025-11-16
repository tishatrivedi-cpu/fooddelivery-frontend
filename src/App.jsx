import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Public pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';

// Customer pages
import CustomerDashboard from './pages/customer/Dashboard';
import BrowseRestaurants from './pages/customer/BrowseRestaurants';
import RestaurantDetail from './pages/customer/RestaurantDetail';
// import Cart from './pages/customer/Cart';
import Checkout from './pages/customer/Checkout';
import CustomerOrders from './pages/customer/Orders';
import CustomerProfile from './pages/customer/Profile';

// Restaurant pages
import RestaurantDashboard from './pages/restaurant/Dashboard';
import MenuManagement from './pages/restaurant/MenuManagement';
import RestaurantOrders from './pages/restaurant/Orders';
import RestaurantReports from './pages/restaurant/Reports';
import RestaurantProfile from './pages/restaurant/Profile';

// Delivery pages
import DeliveryDashboard from './pages/delivery/Dashboard';
import DeliveryOrders from './pages/delivery/Orders';
import DeliveryWallet from './pages/delivery/Wallet';
import DeliveryProfile from './pages/delivery/Profile';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminVerification from './pages/admin/Verification';
import AdminComplaints from './pages/admin/Complaints';
import AdminReports from './pages/admin/Reports';
import AdminPayouts from './pages/admin/Payouts';

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={!user ? <Login /> : <Navigate to={`/${user.role === 'customer' ? 'customer' : user.role === 'restaurant_owner' || user.role === 'restaurant_staff' ? 'restaurant' : user.role === 'delivery_agent' ? 'delivery' : 'admin'}/dashboard`} />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />

      {/* Customer routes */}
      <Route path="/customer/dashboard" element={<ProtectedRoute allowedRoles={['customer']}><CustomerDashboard /></ProtectedRoute>} />
      <Route path="/customer/restaurants" element={<ProtectedRoute allowedRoles={['customer']}><BrowseRestaurants /></ProtectedRoute>} />
      <Route path="/customer/restaurants/:id" element={<ProtectedRoute allowedRoles={['customer']}><RestaurantDetail /></ProtectedRoute>} />
      {/* <Route path="/customer/cart" element={<ProtectedRoute allowedRoles={['customer']}><Cart /></ProtectedRoute>} /> */}
      <Route path="/customer/checkout" element={<ProtectedRoute allowedRoles={['customer']}><Checkout /></ProtectedRoute>} />
      <Route path="/customer/orders" element={<ProtectedRoute allowedRoles={['customer']}><CustomerOrders /></ProtectedRoute>} />
      <Route path="/customer/profile" element={<ProtectedRoute allowedRoles={['customer']}><CustomerProfile /></ProtectedRoute>} />

      {/* Restaurant routes */}
      <Route path="/restaurant/dashboard" element={<ProtectedRoute allowedRoles={['restaurant_owner', 'restaurant_staff']}><RestaurantDashboard /></ProtectedRoute>} />
      <Route path="/restaurant/menu" element={<ProtectedRoute allowedRoles={['restaurant_owner', 'restaurant_staff']}><MenuManagement /></ProtectedRoute>} />
      <Route path="/restaurant/orders" element={<ProtectedRoute allowedRoles={['restaurant_owner', 'restaurant_staff']}><RestaurantOrders /></ProtectedRoute>} />
      <Route path="/restaurant/reports" element={<ProtectedRoute allowedRoles={['restaurant_owner']}><RestaurantReports /></ProtectedRoute>} />
      <Route path="/restaurant/profile" element={<ProtectedRoute allowedRoles={['restaurant_owner', 'restaurant_staff']}><RestaurantProfile /></ProtectedRoute>} />

      {/* Delivery routes */}
      <Route path="/delivery/dashboard" element={<ProtectedRoute allowedRoles={['delivery_agent']}><DeliveryDashboard /></ProtectedRoute>} />
      <Route path="/delivery/orders" element={<ProtectedRoute allowedRoles={['delivery_agent']}><DeliveryOrders /></ProtectedRoute>} />
      <Route path="/delivery/wallet" element={<ProtectedRoute allowedRoles={['delivery_agent']}><DeliveryWallet /></ProtectedRoute>} />
      <Route path="/delivery/profile" element={<ProtectedRoute allowedRoles={['delivery_agent']}><DeliveryProfile /></ProtectedRoute>} />

      {/* Admin routes */}
      <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/verification" element={<ProtectedRoute allowedRoles={['admin']}><AdminVerification /></ProtectedRoute>} />
      <Route path="/admin/complaints" element={<ProtectedRoute allowedRoles={['admin']}><AdminComplaints /></ProtectedRoute>} />
      <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={['admin']}><AdminReports /></ProtectedRoute>} />
      <Route path="/admin/payouts" element={<ProtectedRoute allowedRoles={['admin']}><AdminPayouts /></ProtectedRoute>} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;

