import { useState } from 'react';
import Layout from '../../components/Layout';
import api from '../../utils/api';

const AdminReports = () => {
  const [activeTab, setActiveTab] = useState('food-items');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchReport = async (type) => {
    setLoading(true);
    try {
      let reportData;
      switch (type) {
        case 'food-items':
          reportData = await api.get('/reports/food-items');
          break;
        case 'users':
          reportData = await api.get('/reports/users');
          break;
        case 'orders':
          reportData = await api.get('/reports/orders');
          break;
        case 'payments':
          reportData = await api.get('/reports/payments-delivery');
          break;
        default:
          return;
      }
      setData(reportData);
    } catch (error) {
      console.error('Failed to fetch report:', error);
      alert('Failed to fetch report');
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    fetchReport(tab);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-6">Reports</h1>

        <div className="mb-6 flex gap-4 border-b">
          <button
            onClick={() => handleTabChange('food-items')}
            className={`px-4 py-2 ${activeTab === 'food-items' ? 'border-b-2 border-blue-600' : ''}`}
          >
            Food Items
          </button>
          <button
            onClick={() => handleTabChange('users')}
            className={`px-4 py-2 ${activeTab === 'users' ? 'border-b-2 border-blue-600' : ''}`}
          >
            Users
          </button>
          <button
            onClick={() => handleTabChange('orders')}
            className={`px-4 py-2 ${activeTab === 'orders' ? 'border-b-2 border-blue-600' : ''}`}
          >
            Orders
          </button>
          <button
            onClick={() => handleTabChange('payments')}
            className={`px-4 py-2 ${activeTab === 'payments' ? 'border-b-2 border-blue-600' : ''}`}
          >
            Payments & Delivery
          </button>
        </div>

        {loading ? (
          <div>Loading...</div>
        ) : data ? (
          <div className="bg-white p-6 rounded-lg shadow-md">
            {activeTab === 'food-items' && (
              <div>
                <h2 className="text-2xl font-semibold mb-4">Food Items Report</h2>
                <p className="mb-4">Total Items: {data.count}</p>
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr>
                        <th className="px-4 py-2 border">Name</th>
                        <th className="px-4 py-2 border">Category</th>
                        <th className="px-4 py-2 border">Cuisine</th>
                        <th className="px-4 py-2 border">Price</th>
                        <th className="px-4 py-2 border">Availability</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.menuItems?.slice(0, 20).map((item) => (
                        <tr key={item._id}>
                          <td className="px-4 py-2 border">{item.name}</td>
                          <td className="px-4 py-2 border">{item.category}</td>
                          <td className="px-4 py-2 border">{item.cuisine}</td>
                          <td className="px-4 py-2 border">₹{item.price}</td>
                          <td className="px-4 py-2 border">
                            {item.availability ? 'Available' : 'Out of Stock'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div>
                <h2 className="text-2xl font-semibold mb-4">Users Report</h2>
                <p className="mb-4">Total Users: {data.total}</p>
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-gray-600">Customers</p>
                    <p className="text-2xl font-bold">{data.grouped?.customers?.length || 0}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Restaurant Owners</p>
                    <p className="text-2xl font-bold">{data.grouped?.restaurant_owners?.length || 0}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Delivery Agents</p>
                    <p className="text-2xl font-bold">{data.grouped?.delivery_agents?.length || 0}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Admins</p>
                    <p className="text-2xl font-bold">{data.grouped?.admins?.length || 0}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h2 className="text-2xl font-semibold mb-4">Orders Report</h2>
                <p className="mb-4">Total Orders: {data.count}</p>
                <p className="mb-4">Total Revenue: ₹{data.totalRevenue?.toFixed(2)}</p>
              </div>
            )}

            {activeTab === 'payments' && (
              <div>
                <h2 className="text-2xl font-semibold mb-4">Payments & Delivery Performance</h2>
                <div className="grid grid-cols-4 gap-4 mb-6">
                  <div>
                    <p className="text-gray-600">Total Payments</p>
                    <p className="text-2xl font-bold">{data.paymentStats?.total || 0}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Paid</p>
                    <p className="text-2xl font-bold">{data.paymentStats?.paid || 0}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Pending</p>
                    <p className="text-2xl font-bold">{data.paymentStats?.pending || 0}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Refunded</p>
                    <p className="text-2xl font-bold">{data.paymentStats?.refunded || 0}</p>
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-4">Delivery Agent Performance</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr>
                        <th className="px-4 py-2 border">Agent</th>
                        <th className="px-4 py-2 border">Total Deliveries</th>
                        <th className="px-4 py-2 border">On-Time</th>
                        <th className="px-4 py-2 border">Delayed</th>
                        <th className="px-4 py-2 border">Avg Rating</th>
                        <th className="px-4 py-2 border">Earnings</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.agentPerformance?.map((agent) => (
                        <tr key={agent.agentId}>
                          <td className="px-4 py-2 border">{agent.username}</td>
                          <td className="px-4 py-2 border">{agent.totalDeliveries}</td>
                          <td className="px-4 py-2 border">{agent.onTimeDeliveries}</td>
                          <td className="px-4 py-2 border">{agent.delayedDeliveries}</td>
                          <td className="px-4 py-2 border">{agent.averageRating.toFixed(1)}</td>
                          <td className="px-4 py-2 border">₹{agent.totalEarnings}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        ) : (
          <p className="text-gray-600">Select a report tab to view data</p>
        )}
      </div>
    </Layout>
  );
};

export default AdminReports;

