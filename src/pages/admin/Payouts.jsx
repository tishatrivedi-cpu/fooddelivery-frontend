import Layout from '../../components/Layout';

const AdminPayouts = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-6">Payouts Management</h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600">
            Payout management interface. This would integrate with payment gateways
            to process payouts to restaurants and delivery agents.
          </p>
          <p className="text-gray-600 mt-4">
            Features would include:
          </p>
          <ul className="list-disc list-inside mt-2 text-gray-600">
            <li>View pending payouts</li>
            <li>Process payouts to restaurants</li>
            <li>Process payouts to delivery agents</li>
            <li>Add incentives and penalties</li>
            <li>View payout history</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default AdminPayouts;

