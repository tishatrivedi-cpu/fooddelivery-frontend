import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import { useEffect, useState } from 'react';
import api from '../../utils/api';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await api.get('/orders?status=PLACED,ACCEPTED,PREPARING,ON_THE_WAY');
        setOrders(data.orders || []);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-6">Welcome, {user?.username}!</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            to="/customer/restaurants"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <div className="text-4xl mb-2">🍕</div>
            <h3 className="text-xl font-semibold">Browse Restaurants</h3>
            <p className="text-gray-600">Order from your favorite restaurants</p>
          </Link>
          <Link
            to="/customer/orders"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <div className="text-4xl mb-2">📦</div>
            <h3 className="text-xl font-semibold">My Orders</h3>
            <p className="text-gray-600">Track your orders</p>
          </Link>
          <Link
            to="/customer/profile"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <div className="text-4xl mb-2">👤</div>
            <h3 className="text-xl font-semibold">Profile</h3>
            <p className="text-gray-600">Manage your account</p>
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">Active Orders</h2>
          {loading ? (
            <div>Loading...</div>
          ) : orders.length === 0 ? (
            <p className="text-gray-600">No active orders</p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="border-b pb-4">
                  <div className="flex justify-between">
                    <div>
                      <p className="font-semibold">Order #{order.orderNumber}</p>
                      <p className="text-gray-600">{order.restaurantId?.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₹{order.total}</p>
                      <span className={`px-2 py-1 rounded text-sm ${
                        order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
                        order.status === 'CANCELLED' ? 'bg-red-100 text-red-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default CustomerDashboard;

