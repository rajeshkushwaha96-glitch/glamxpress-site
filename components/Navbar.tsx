import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/#gallery' },
    { name: 'Pricing', path: '/#pricing' },
    { name: 'Meet Artist', path: '/#artist' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path.startsWith('/#')) return false;
    return location.pathname === path;
  };

  return (
    <nav className="sticky top-0 z-50 bg-pink-50/90 backdrop-blur-md border-b border-pink-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <motion.div 
                whileHover={{ rotate: 15, scale: 1.1 }}
                className="bg-gradient-to-tr from-pink-500 to-purple-600 p-2 rounded-xl shadow-lg shadow-pink-500/20"
              >
                <Sparkles className="h-6 w-6 text-white" />
              </motion.div>
              <span className="font-black text-2xl tracking-tighter text-gray-900 group-hover:text-pink-600 transition-colors">
                GlamXpress
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-1">
              {navLinks.map((link) => (
                link.path.includes('#') ? (
                  <a
                    key={link.name}
                    href={link.path}
                    className="relative px-4 py-2 text-sm font-bold text-gray-700 hover:text-pink-600 transition-colors group"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-pink-600 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="relative px-4 py-2 text-sm font-bold text-gray-700 hover:text-pink-600 transition-colors group"
                  >
                    {link.name}
                    {isActive(link.path) && (
                      <motion.div 
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-4 right-4 h-0.5 bg-pink-600 rounded-full"
                      />
                    )}
                    <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-pink-600 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                  </Link>
                )
              ))}
            </div>
            
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/919312622229?text=Hi%20GlamXpress!%20I%20would%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full text-sm font-black shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 transition-all"
            >
              Book Now
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-gray-700 hover:bg-pink-100 hover:text-pink-600 transition-colors"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-pink-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                link.path.includes('#') ? (
                  <a
                    key={link.name}
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 rounded-xl text-base font-bold text-gray-700 hover:text-pink-600 hover:bg-pink-50 transition-colors"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors ${
                      isActive(link.path)
                        ? 'text-pink-600 bg-pink-50'
                        : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              ))}
              <div className="pt-4">
                <a
                  href="https://wa.me/919312622229?text=Hi%20GlamXpress!%20I%20would%20like%20to%20book%20an%20appointment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-4 rounded-2xl font-black shadow-lg"
                >
                  Book on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
