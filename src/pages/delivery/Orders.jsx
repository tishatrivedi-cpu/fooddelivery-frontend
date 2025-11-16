import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import api from '../../utils/api';

const DeliveryOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await api.get('/orders');
      setOrders(data.orders || []);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status });
      fetchOrders();
    } catch (error) {
      alert(error.message || 'Failed to update status');
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-6">My Deliveries</h1>

        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order._id} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between mb-4">
                  <div>
                    <p className="font-semibold text-lg">Order #{order.orderNumber}</p>
                    <p className="text-gray-600">{order.restaurantId?.name}</p>
                    <p className="text-sm text-gray-500">
                      Delivery to: {order.deliveryAddress?.street}, {order.deliveryAddress?.city}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-lg">₹{order.total}</p>
                    <span className={`px-3 py-1 rounded text-sm ${
                      order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  {order.status === 'ASSIGNED' && (
                    <button
                      onClick={() => updateStatus(order._id, 'PICKED_UP')}
                      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                      Mark Picked Up
                    </button>
                  )}
                  {order.status === 'PICKED_UP' && (
                    <button
                      onClick={() => updateStatus(order._id, 'ON_THE_WAY')}
                      className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700"
                    >
                      On The Way
                    </button>
                  )}
                  {order.status === 'ON_THE_WAY' && (
                    <button
                      onClick={() => updateStatus(order._id, 'DELIVERED')}
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                      Mark Delivered
                    </button>
                  )}
                  {order.deliveryAddress && (
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${order.deliveryAddress.coordinates?.lat},${order.deliveryAddress.coordinates?.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                    >
                      View Map
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default DeliveryOrders;

