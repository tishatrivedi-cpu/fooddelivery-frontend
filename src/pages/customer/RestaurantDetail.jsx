import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import api from '../../utils/api';

const RestaurantDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurant();
    fetchMenu();
    loadCart();
  }, [id]);

  const fetchRestaurant = async () => {
    try {
      const data = await api.get(`/restaurants/${id}`);
      setRestaurant(data.restaurant);
    } catch (error) {
      console.error('Failed to fetch restaurant:', error);
    }
  };

  const fetchMenu = async () => {
    try {
      const data = await api.get(`/restaurants/${id}/menu?availability=true`);
      setMenuItems(data.menuItems || []);
    } catch (error) {
      console.error('Failed to fetch menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCart = () => {
    const saved = localStorage.getItem(`cart_${id}`);
    if (saved) setCart(JSON.parse(saved));
  };

  const addToCart = (item) => {
    if (!item.availability || item.quantity === 0) {
      alert('Item is out of stock');
      return;
    }
    const existing = cart.find(i => i.menuItemId === item._id);
    if (existing) {
      const updated = cart.map(i =>
        i.menuItemId === item._id ? { ...i, quantity: i.quantity + 1 } : i
      );
      setCart(updated);
      localStorage.setItem(`cart_${id}`, JSON.stringify(updated));
    } else {
      const updated = [...cart, { menuItemId: item._id, name: item.name, price: item.price, quantity: 1 }];
      setCart(updated);
      localStorage.setItem(`cart_${id}`, JSON.stringify(updated));
    }
  };

  const goToCheckout = () => {
    navigate('/customer/checkout', { state: { restaurantId: id, restaurant, cart } });
  };

  if (loading) return <Layout><div>Loading...</div></Layout>;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {restaurant && (
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">{restaurant.name}</h1>
            <p className="text-gray-600 mb-2">{restaurant.cuisine?.join(', ')}</p>
            <p className="text-gray-600">{restaurant.address?.street}, {restaurant.address?.city}</p>
            <div className="mt-2">
              <span className="text-yellow-500">★</span>
              <span className="ml-1">{restaurant.rating?.average?.toFixed(1) || '0.0'}</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-4">Menu</h2>
            <div className="space-y-4">
              {menuItems.map((item) => (
                <div key={item._id} className="bg-white p-4 rounded-lg shadow-md flex justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                    <p className="text-lg font-semibold mt-2">₹{item.price}</p>
                    {item.quantity === 0 && (
                      <span className="text-red-500 text-sm">Out of stock</span>
                    )}
                  </div>
                  <button
                    onClick={() => addToCart(item)}
                    disabled={!item.availability || item.quantity === 0}
                    className="ml-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                  >
                    Add
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-4">
              <h3 className="text-xl font-semibold mb-4">Cart ({cart.length} items)</h3>
              {cart.length === 0 ? (
                <p className="text-gray-600">Cart is empty</p>
              ) : (
                <>
                  <div className="space-y-2 mb-4">
                    {cart.map((item, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>{item.name} x {item.quantity}</span>
                        <span>₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-4 mb-4">
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total:</span>
                      <span>₹{cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}</span>
                    </div>
                  </div>
                  <button
                    onClick={goToCheckout}
                    className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                  >
                    Checkout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RestaurantDetail;

