import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import api from '../../utils/api';

const AdminVerification = () => {
  const [users, setUsers] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('restaurants');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersData, restaurantsData] = await Promise.all([
        api.get('/users?status=under_verification'),
        api.get('/restaurants?status=pending')
      ]);
      setUsers(usersData.users || []);
      setRestaurants(restaurantsData.restaurants || []);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const verifyUser = async (userId, status) => {
    try {
      await api.put(`/users/${userId}/status`, { status });
      fetchData();
    } catch (error) {
      alert(error.message || 'Failed to verify user');
    }
  };

  const verifyRestaurant = async (restaurantId, status) => {
    try {
      await api.put(`/restaurants/${restaurantId}/status`, { status });
      fetchData();
    } catch (error) {
      alert(error.message || 'Failed to verify restaurant');
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-6">Verification</h1>

        <div className="mb-6 flex gap-4 border-b">
          <button
            onClick={() => setActiveTab('restaurants')}
            className={`px-4 py-2 ${activeTab === 'restaurants' ? 'border-b-2 border-blue-600' : ''}`}
          >
            Restaurants ({restaurants.length})
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 ${activeTab === 'users' ? 'border-b-2 border-blue-600' : ''}`}
          >
            Users ({users.length})
          </button>
        </div>

        {loading ? (
          <div>Loading...</div>
        ) : activeTab === 'restaurants' ? (
          <div className="space-y-4">
            {restaurants.map((restaurant) => (
              <div key={restaurant._id} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">{restaurant.name}</h3>
                    <p className="text-gray-600">{restaurant.address?.city}</p>
                    <p className="text-gray-600">{restaurant.cuisine?.join(', ')}</p>
                    <p className="text-sm text-gray-500">Owner: {restaurant.ownerId?.username}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => verifyRestaurant(restaurant._id, 'approved')}
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => verifyRestaurant(restaurant._id, 'rejected')}
                      className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {users
              .filter(u => u.role === 'restaurant_owner' || u.role === 'delivery_agent')
              .map((user) => (
                <div key={user._id} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="text-xl font-semibold">{user.username}</h3>
                      <p className="text-gray-600">{user.email}</p>
                      <p className="text-gray-600">Role: {user.role}</p>
                      {user.role === 'delivery_agent' && user.deliveryAgentInfo && (
                        <div className="mt-2 text-sm">
                          <p>License: {user.deliveryAgentInfo.licenseNumber || 'N/A'}</p>
                          <p>Vehicle: {user.deliveryAgentInfo.vehicleType || 'N/A'}</p>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => verifyUser(user._id, 'active')}
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => verifyUser(user._id, 'blocked')}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminVerification;

