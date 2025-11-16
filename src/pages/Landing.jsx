import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const Landing = () => {
  return (
    <Layout>
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to Food Delivery</h1>
          <p className="text-xl mb-8">Order your favorite food from the best restaurants</p>
          <div className="space-x-4">
            <Link
              to="/register"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-4">🍕</div>
            <h3 className="text-xl font-semibold mb-2">Browse Restaurants</h3>
            <p className="text-gray-600">Discover amazing restaurants near you</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🛒</div>
            <h3 className="text-xl font-semibold mb-2">Easy Ordering</h3>
            <p className="text-gray-600">Order your favorite meals with just a few clicks</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Get your food delivered quickly and safely</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Landing;

