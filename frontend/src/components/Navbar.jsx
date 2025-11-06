import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FiShoppingCart, FiUser, FiLogOut, FiSettings } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold gradient-text flex items-center">
              🛍️ Simple E-commerce
            </Link>
          </div>
          
          <div className="flex items-center space-x-2">
            <Link 
              to="/" 
              className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
            >
              Home
            </Link>
            
            <Link 
              to="/cart" 
              className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-colors duration-200"
            >
              <FiShoppingCart className="mr-1" />
              Cart
            </Link>
            
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link 
                    to="/admin" 
                    className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-md"
                  >
                    <FiSettings className="mr-1" />
                    Admin Panel
                  </Link>
                )}
                <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-gray-200">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-gray-700 text-sm font-medium">
                      {user.name}
                    </span>
                  </div>
                  <button
                    onClick={logout}
                    className="text-gray-600 hover:text-red-600 px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-colors duration-200"
                  >
                    <FiLogOut className="mr-1" />
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link 
                  to="/login" 
                  className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-colors duration-200"
                >
                  <FiUser className="mr-1" />
                  Login
                </Link>
                <Link 
                  to="/signup" 
                  className="btn-primary text-sm"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
