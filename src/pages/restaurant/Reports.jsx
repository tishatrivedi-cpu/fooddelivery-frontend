import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import api from '../../utils/api';

const RestaurantReports = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const userData = await api.get('/auth/me');
      const restaurants = await api.get('/restaurants');
      const myRestaurant = restaurants.restaurants?.find(r => r.ownerId._id === userData.user._id);
      
      if (myRestaurant) {
        const data = await api.get(`/restaurants/${myRestaurant._id}/analytics`);
        setAnalytics(data.analytics);
      }
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-6">Reports & Analytics</h1>

        {loading ? (
          <div>Loading...</div>
        ) : analytics ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-gray-600 mb-2">Weekly Revenue</h3>
                <p className="text-3xl font-bold">₹{analytics.weeklyRevenue.toFixed(2)}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-4">Status Breakdown</h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div>
                  <p className="text-gray-600">Placed</p>
                  <p className="text-2xl font-bold">{analytics.statusBreakdown.PLACED || 0}</p>
                </div>
                <div>
                  <p className="text-gray-600">Accepted</p>
                  <p className="text-2xl font-bold">{analytics.statusBreakdown.ACCEPTED || 0}</p>
                </div>
                <div>
                  <p className="text-gray-600">Preparing</p>
                  <p className="text-2xl font-bold">{analytics.statusBreakdown.PREPARING || 0}</p>
                </div>
                <div>
                  <p className="text-gray-600">Delivered</p>
                  <p className="text-2xl font-bold">{analytics.statusBreakdown.DELIVERED || 0}</p>
                </div>
                <div>
                  <p className="text-gray-600">Cancelled</p>
                  <p className="text-2xl font-bold">{analytics.statusBreakdown.CANCELLED || 0}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-gray-600">No data available</p>
        )}
      </div>
    </Layout>
  );
};

export default RestaurantReports;

