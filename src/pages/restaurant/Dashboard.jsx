import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import api from '../../utils/api';

const RestaurantDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Get restaurant ID from user or fetch it
      const userData = await api.get('/auth/me');
      const restaurants = await api.get('/restaurants');
      const myRestaurant = restaurants.restaurants?.find(r => r.ownerId._id === userData.user._id);
      
      if (myRestaurant) {
        const [analyticsData, ordersData] = await Promise.all([
          api.get(`/restaurants/${myRestaurant._id}/analytics`),
          api.get('/orders')
        ]);
        setAnalytics(analyticsData.analytics);
        setOrders(ordersData.orders?.slice(0, 5) || []);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-6">Restaurant Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Link to="/restaurant/menu" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg">
            <div className="text-4xl mb-2">🍽️</div>
            <h3 className="font-semibold">Menu Management</h3>
          </Link>
          <Link to="/restaurant/orders" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg">
            <div className="text-4xl mb-2">📦</div>
            <h3 className="font-semibold">Orders</h3>
          </Link>
          <Link to="/restaurant/reports" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg">
            <div className="text-4xl mb-2">📊</div>
            <h3 className="font-semibold">Reports</h3>
          </Link>
          <Link to="/restaurant/profile" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg">
            <div className="text-4xl mb-2">⚙️</div>
            <h3 className="font-semibold">Settings</h3>
          </Link>
        </div>

        {loading ? (
          <div>Loading...</div>
        ) : analytics ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-gray-600 mb-2">Total Orders</h3>
              <p className="text-3xl font-bold">{analytics.totalOrders}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-gray-600 mb-2">Total Revenue</h3>
              <p className="text-3xl font-bold">₹{analytics.totalRevenue.toFixed(2)}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-gray-600 mb-2">Avg Order Value</h3>
              <p className="text-3xl font-bold">₹{analytics.averageOrderValue.toFixed(2)}</p>
            </div>
          </div>
        ) : null}

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">Recent Orders</h2>
          {orders.length === 0 ? (
            <p className="text-gray-600">No recent orders</p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="border-b pb-4">
                  <div className="flex justify-between">
                    <div>
                      <p className="font-semibold">Order #{order.orderNumber}</p>
                      <p className="text-gray-600">{order.customerId?.username}</p>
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

export default RestaurantDashboard;

