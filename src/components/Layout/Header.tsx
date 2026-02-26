import { useState } from 'react';
import { ShoppingCart, Menu, X, LogOut, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { CartDrawer } from '../Cart/CartDrawer';

export const Header = () => {
  const { user, signOut } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="bg-black text-white sticky top-0 z-30 border-b-4 border-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="text-2xl font-bold hover:text-gray-300 transition-colors">
              ELITE STORE
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className="font-bold hover:text-gray-300 transition-colors">
                Shop
              </Link>
              {user && (
                <>
                  <Link to="/dashboard" className="font-bold hover:text-gray-300 transition-colors">
                    Dashboard
                  </Link>
                  <Link to="/todos" className="font-bold hover:text-gray-300 transition-colors">
                    Todos
                  </Link>
                  <Link to="/counter" className="font-bold hover:text-gray-300 transition-colors">
                    Counter
                  </Link>
                </>
              )}
              <Link to="/contact" className="font-bold hover:text-gray-300 transition-colors">
                Contact
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 hover:bg-white hover:text-black transition-colors"
              >
                <ShoppingCart size={24} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-white text-black w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              {user ? (
                <>
                  <button
                    onClick={handleSignOut}
                    className="hidden md:flex items-center gap-2 bg-white text-black px-4 py-2 font-bold hover:bg-gray-200 transition-colors"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/auth"
                  className="hidden md:flex items-center gap-2 bg-white text-black px-4 py-2 font-bold hover:bg-gray-200 transition-colors"
                >
                  <User size={18} />
                  Login
                </Link>
              )}

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 hover:bg-white hover:text-black transition-colors"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden border-t-2 border-white py-4">
              <nav className="flex flex-col gap-3">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-bold hover:text-gray-300 transition-colors"
                >
                  Shop
                </Link>
                {user && (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="font-bold hover:text-gray-300 transition-colors"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/todos"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="font-bold hover:text-gray-300 transition-colors"
                    >
                      Todos
                    </Link>
                    <Link
                      to="/counter"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="font-bold hover:text-gray-300 transition-colors"
                    >
                      Counter
                    </Link>
                  </>
                )}
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-bold hover:text-gray-300 transition-colors"
                >
                  Contact
                </Link>
                {user ? (
                  <button
                    onClick={handleSignOut}
                    className="font-bold hover:text-gray-300 transition-colors text-left"
                  >
                    Logout
                  </button>
                ) : (
                  <Link
                    to="/auth"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-bold hover:text-gray-300 transition-colors"
                  >
                    Login
                  </Link>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};
