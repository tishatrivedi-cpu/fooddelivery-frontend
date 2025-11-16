import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';

const AdminDashboard = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            to="/admin/verification"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <div className="text-4xl mb-2">✅</div>
            <h3 className="font-semibold">Verification</h3>
            <p className="text-gray-600 text-sm">Verify restaurants & agents</p>
          </Link>
          <Link
            to="/admin/complaints"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <div className="text-4xl mb-2">📋</div>
            <h3 className="font-semibold">Complaints</h3>
            <p className="text-gray-600 text-sm">Manage complaints</p>
          </Link>
          <Link
            to="/admin/reports"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <div className="text-4xl mb-2">📊</div>
            <h3 className="font-semibold">Reports</h3>
            <p className="text-gray-600 text-sm">View system reports</p>
          </Link>
          <Link
            to="/admin/payouts"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <div className="text-4xl mb-2">💰</div>
            <h3 className="font-semibold">Payouts</h3>
            <p className="text-gray-600 text-sm">Manage payouts</p>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;

