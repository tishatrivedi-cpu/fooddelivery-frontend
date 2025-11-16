import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

const DeliveryProfile = () => {
  const { user } = useAuth();
  const [availability, setAvailability] = useState('offline');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user?.deliveryAgentInfo) {
      setAvailability(user.deliveryAgentInfo.availabilityStatus || 'offline');
    }
  }, [user]);

  const updateAvailability = async (status) => {
    setLoading(true);
    try {
      await api.put('/delivery/availability', { availabilityStatus: status });
      setAvailability(status);
      alert('Availability updated');
    } catch (error) {
      alert(error.message || 'Failed to update availability');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-6">Profile</h1>

        <div className="bg-white p-6 rounded-lg shadow-md space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">Availability Status</h2>
            <div className="flex gap-4">
              <button
                onClick={() => updateAvailability('online')}
                disabled={loading || availability === 'online'}
                className={`px-6 py-3 rounded ${
                  availability === 'online'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                } disabled:opacity-50`}
              >
                Online
              </button>
              <button
                onClick={() => updateAvailability('offline')}
                disabled={loading || availability === 'offline'}
                className={`px-6 py-3 rounded ${
                  availability === 'offline'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                } disabled:opacity-50`}
              >
                Offline
              </button>
              <button
                onClick={() => updateAvailability('busy')}
                disabled={loading || availability === 'busy'}
                className={`px-6 py-3 rounded ${
                  availability === 'busy'
                    ? 'bg-yellow-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                } disabled:opacity-50`}
              >
                Busy
              </button>
            </div>
          </div>

          {user?.deliveryAgentInfo && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Performance</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600">Total Deliveries</p>
                  <p className="text-2xl font-bold">{user.deliveryAgentInfo.totalDeliveries}</p>
                </div>
                <div>
                  <p className="text-gray-600">Average Rating</p>
                  <p className="text-2xl font-bold">
                    {user.deliveryAgentInfo.averageRating?.toFixed(1) || '0.0'}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">Total Earnings</p>
                  <p className="text-2xl font-bold">₹{user.deliveryAgentInfo.totalEarnings || 0}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default DeliveryProfile;

