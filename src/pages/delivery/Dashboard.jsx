import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import api from '../../utils/api';

const DeliveryDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [availableOrders, setAvailableOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [myOrders, available] = await Promise.all([
        api.get('/orders'),
        api.get('/delivery/available')
      ]);
      setOrders(myOrders.orders || []);
      setAvailableOrders(available.orders || []);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const acceptOrder = async (orderId) => {
    try {
      await api.put(`/delivery/${orderId}/accept`);
      fetchData();
    } catch (error) {
      alert(error.message || 'Failed to accept order');
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-6">Delivery Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link to="/delivery/orders" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg">
            <div className="text-4xl mb-2">📦</div>
            <h3 className="font-semibold">My Deliveries</h3>
          </Link>
          <Link to="/delivery/wallet" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg">
            <div className="text-4xl mb-2">💰</div>
            <h3 className="font-semibold">Earnings</h3>
          </Link>
          <Link to="/delivery/profile" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg">
            <div className="text-4xl mb-2">👤</div>
            <h3 className="font-semibold">Profile</h3>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">Available Deliveries</h2>
            {availableOrders.length === 0 ? (
              <p className="text-gray-600">No available deliveries</p>
            ) : (
              <div className="space-y-4">
                {availableOrders.map((order) => (
                  <div key={order._id} className="border-b pb-4">
                    <div className="flex justify-between">
                      <div>
                        <p className="font-semibold">Order #{order.orderNumber}</p>
                        <p className="text-gray-600">{order.restaurantId?.name}</p>
                        <p className="text-sm text-gray-500">₹{order.total}</p>
                      </div>
                      <button
                        onClick={() => acceptOrder(order._id)}
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                      >
                        Accept
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">My Active Deliveries</h2>
            {orders.filter(o => ['ASSIGNED', 'PICKED_UP', 'ON_THE_WAY'].includes(o.status)).length === 0 ? (
              <p className="text-gray-600">No active deliveries</p>
            ) : (
              <div className="space-y-4">
                {orders
                  .filter(o => ['ASSIGNED', 'PICKED_UP', 'ON_THE_WAY'].includes(o.status))
                  .map((order) => (
                    <div key={order._id} className="border-b pb-4">
                      <div className="flex justify-between">
                        <div>
                          <p className="font-semibold">Order #{order.orderNumber}</p>
                          <p className="text-gray-600">{order.restaurantId?.name}</p>
                          <span className={`px-2 py-1 rounded text-sm ${
                            order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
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
      </div>
    </Layout>
  );
};

export default DeliveryDashboard;

