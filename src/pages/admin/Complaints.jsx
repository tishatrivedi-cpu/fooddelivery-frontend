import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import api from '../../utils/api';

const AdminComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const data = await api.get('/complaints');
      setComplaints(data.complaints || []);
    } catch (error) {
      console.error('Failed to fetch complaints:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (complaintId, status, notes) => {
    try {
      await api.put(`/complaints/${complaintId}/status`, {
        status,
        resolutionNotes: notes
      });
      fetchComplaints();
    } catch (error) {
      alert(error.message || 'Failed to update complaint');
    }
  };

  const filteredComplaints = filter
    ? complaints.filter(c => c.status === filter)
    : complaints;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-6">Complaints Management</h1>

        <div className="mb-6">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border rounded-md"
          >
            <option value="">All Complaints</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="space-y-4">
            {filteredComplaints.map((complaint) => (
              <div key={complaint._id} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold">{complaint.subject}</h3>
                    <p className="text-gray-600">From: {complaint.customerId?.username}</p>
                    <p className="text-gray-600">Type: {complaint.type}</p>
                    {complaint.restaurantId && (
                      <p className="text-gray-600">Restaurant: {complaint.restaurantId?.name}</p>
                    )}
                    {complaint.deliveryAgentId && (
                      <p className="text-gray-600">Agent: {complaint.deliveryAgentId?.username}</p>
                    )}
                  </div>
                  <span className={`px-3 py-1 rounded text-sm ${
                    complaint.status === 'resolved' ? 'bg-green-100 text-green-800' :
                    complaint.status === 'closed' ? 'bg-gray-100 text-gray-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {complaint.status}
                  </span>
                </div>
                <p className="mb-4">{complaint.description}</p>
                {complaint.resolutionNotes && (
                  <div className="bg-gray-50 p-4 rounded mb-4">
                    <p className="font-semibold">Resolution Notes:</p>
                    <p>{complaint.resolutionNotes}</p>
                  </div>
                )}
                <div className="flex gap-2">
                  {complaint.status === 'open' && (
                    <>
                      <button
                        onClick={() => updateStatus(complaint._id, 'in_progress', '')}
                        className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700"
                      >
                        Mark In Progress
                      </button>
                      <button
                        onClick={() => {
                          const notes = prompt('Enter resolution notes:');
                          if (notes) updateStatus(complaint._id, 'resolved', notes);
                        }}
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                      >
                        Resolve
                      </button>
                    </>
                  )}
                  {complaint.status === 'in_progress' && (
                    <button
                      onClick={() => {
                        const notes = prompt('Enter resolution notes:');
                        if (notes) updateStatus(complaint._id, 'resolved', notes);
                      }}
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                      Resolve
                    </button>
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

export default AdminComplaints;

