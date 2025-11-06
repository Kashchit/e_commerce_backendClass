import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi';
import { formatINR } from '../utils/currency';

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState({});
  const [checkingOut, setCheckingOut] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchCart = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/cart');
      setCart(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity <= 0) return;
    
    setUpdating(prev => ({ ...prev, [productId]: true }));
    
    try {
      await axios.put('http://localhost:5001/api/cart/update', {
        productId,
        quantity: newQuantity
      });
      fetchCart();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update cart');
    } finally {
      setUpdating(prev => ({ ...prev, [productId]: false }));
    }
  };

  const removeFromCart = async (productId) => {
    try {
      await axios.post('http://localhost:5001/api/cart/remove', {
        productId
      });
      fetchCart();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to remove from cart');
    }
  };

  const checkout = async () => {
    if (!cart || cart.products.length === 0) return;
    
    setCheckingOut(true);
    try {
      await axios.post('http://localhost:5001/api/orders/checkout');
      alert('Order placed successfully!');
      fetchCart();
    } catch (error) {
      alert(error.response?.data?.message || 'Checkout failed');
    } finally {
      setCheckingOut(false);
    }
  };

  const calculateTotal = () => {
    if (!cart || !cart.products) return 0;
    return cart.products.reduce((total, item) => {
      return total + (item.productId.price * item.quantity);
    }, 0);
  };

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please Login</h1>
          <p className="text-gray-600">You need to be logged in to view your cart.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">Shopping Cart</h1>
          <p className="text-gray-600">Review your items before checkout</p>
        </div>
      
      {!cart || cart.products.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <FiShoppingBag className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h3>
          <p className="text-gray-500 mb-6">Add some products to get started!</p>
          <Link to="/" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Cart Items ({cart.products.length})</h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {cart.products.map((item) => (
              <div key={item.productId._id} className="px-6 py-4 flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900">{item.productId.name}</h3>
                  <p className="text-gray-600">{formatINR(item.productId.price)}</p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateQuantity(item.productId._id, item.quantity - 1)}
                      disabled={updating[item.productId._id]}
                      className="p-1 rounded-md border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                    >
                      <FiMinus className="h-4 w-4" />
                    </button>
                    
                    <span className="w-8 text-center">{item.quantity}</span>
                    
                    <button
                      onClick={() => updateQuantity(item.productId._id, item.quantity + 1)}
                      disabled={updating[item.productId._id]}
                      className="p-1 rounded-md border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
                    >
                      <FiPlus className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <span className="text-lg font-semibold text-gray-900">
                    {formatINR(item.productId.price * item.quantity)}
                  </span>
                  
                  <button
                    onClick={() => removeFromCart(item.productId._id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                  >
                    <FiTrash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-gray-900">
                Total: {formatINR(calculateTotal())}
              </span>
              <button
                onClick={checkout}
                disabled={checkingOut}
                className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center"
              >
                {checkingOut ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                ) : null}
                {checkingOut ? 'Processing...' : 'Checkout'}
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};

export default CartPage;
