import { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import api from '../../utils/api';

const DeliveryWallet = () => {
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWallet();
  }, []);

  const fetchWallet = async () => {
    try {
      const data = await api.get('/delivery/wallet');
      setWallet(data.wallet);
    } catch (error) {
      console.error('Failed to fetch wallet:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-6">Earnings & Wallet</h1>

        {loading ? (
          <div>Loading...</div>
        ) : wallet ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-gray-600 mb-2">Total Earnings</h3>
                <p className="text-3xl font-bold">₹{wallet.totalEarnings.toFixed(2)}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-gray-600 mb-2">Pending Payout</h3>
                <p className="text-3xl font-bold">₹{wallet.pendingPayout.toFixed(2)}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-gray-600 mb-2">Paid Out</h3>
                <p className="text-3xl font-bold">₹{wallet.paidOut.toFixed(2)}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-4">Incentives</h2>
              {wallet.incentives?.length === 0 ? (
                <p className="text-gray-600">No incentives</p>
              ) : (
                <div className="space-y-2">
                  {wallet.incentives?.map((inc, idx) => (
                    <div key={idx} className="flex justify-between border-b pb-2">
                      <div>
                        <p className="font-semibold">+₹{inc.amount}</p>
                        <p className="text-sm text-gray-600">{inc.reason}</p>
                      </div>
                      <p className="text-sm text-gray-500">
                        {new Date(inc.date).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-4">Recent Transactions</h2>
              {wallet.transactions?.length === 0 ? (
                <p className="text-gray-600">No transactions</p>
              ) : (
                <div className="space-y-2">
                  {wallet.transactions?.slice(0, 10).map((txn, idx) => (
                    <div key={idx} className="flex justify-between border-b pb-2">
                      <div>
                        <p className="font-semibold">
                          {txn.type === 'earning' ? '+' : '-'}₹{txn.amount}
                        </p>
                        <p className="text-sm text-gray-600">{txn.description}</p>
                      </div>
                      <p className="text-sm text-gray-500">
                        {new Date(txn.date).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <p className="text-gray-600">No wallet data</p>
        )}
      </div>
    </Layout>
  );
};

export default DeliveryWallet;

