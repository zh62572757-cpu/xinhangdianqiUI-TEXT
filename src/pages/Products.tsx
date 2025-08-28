import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProductGrid from '@/components/products/ProductGrid';
import { products } from '@/data/products';

// Extract unique categories from products
const categories = ['全部产品', ...Array.from(new Set(products.map(product => product.category)))];

export default function Products() {
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState('全部产品');
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Filter products by active category
  const filteredProducts = activeCategory === '全部产品' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar scrolled={scrolled} />
      
      <main className="flex-grow pt-24">
        {/* Page Header */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl md:text-5xl font-bold mb-4">产品中心</h1>
              <p className="text-xl text-blue-100 max-w-2xl">
                我们提供全系列的工业电气控制产品，满足不同行业和应用场景的需求
              </p>
            </motion.div>
          </div>
        </section>
        
        {/* Product Categories */}
        <section className="py-8 bg-white shadow-md">
          <div className="container mx-auto px-4 md:px-8">
            <div className="flex overflow-x-auto pb-4 scrollbar-hide">
              <div className="flex space-x-2 md:space-x-4">
                {categories.map((category) => (
                  <motion.button
                    key={category}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveCategory(category)}
                    className={`px-5 py-2 rounded-full whitespace-nowrap transition-all duration-300 ${
                      activeCategory === category
                        ? 'bg-blue-600 text-white font-medium shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </section>
        
        {/* Products List */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 md:px-8">
            {filteredProducts.length > 0 ? (
              <ProductGrid products={filteredProducts} />
            ) : (
              <div className="text-center py-16 bg-white rounded-xl shadow-sm">
                <i className="fa-search text-5xl text-gray-300 mb-4"></i>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">未找到产品</h3>
                <p className="text-gray-500">请尝试选择其他分类或联系我们获取帮助</p>
              </div>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}