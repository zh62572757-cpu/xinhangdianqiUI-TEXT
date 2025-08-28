import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface NavbarProps {
  scrolled: boolean;
}

export default function Navbar({ scrolled }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white shadow-md py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="text-2xl font-bold text-blue-600 mr-2">
              <i className="fa-bolt"></i>
            </div>
<span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-blue-500 to-orange-500 [text-shadow:0_2px_4px_rgba(0,0,0,0.2),0_1px_2px_rgba(0,0,0,0.15)] tracking-tight">新航电气</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              首页
            </Link>
            <Link 
              to="/products" 
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              产品中心
            </Link>
            <Link 
              to="/about" 
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              关于我们
            </Link>
            <Link 
              to="/contact" 
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              联系方式
            </Link>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition-colors"
            >
              <i className="fa-envelope mr-2"></i>立即询价
            </motion.button>
          </nav>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={toggleMobileMenu}
          >
            {mobileMenuOpen ? (
              <i className="fa-times text-2xl"></i>
            ) : (
              <i className="fa-bars text-2xl"></i>
            )}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden py-4 space-y-4 bg-white shadow-lg rounded-b-lg mt-2"
          >
            <Link 
              to="/" 
              className="block text-gray-700 hover:text-blue-600 font-medium px-4 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              首页
            </Link>
            <Link 
              to="/products" 
              className="block text-gray-700 hover:text-blue-600 font-medium px-4 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              产品中心
            </Link>
            <Link 
              to="/about" 
              className="block text-gray-700 hover:text-blue-600 font-medium px-4 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              关于我们
            </Link>
            <Link 
              to="/contact" 
              className="block text-gray-700 hover:text-blue-600 font-medium px-4 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              联系方式
            </Link>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition-colors">
              <i className="fa-envelope mr-2"></i>立即询价
            </button>
          </motion.div>
        )}
      </div>
    </header>
  );
}