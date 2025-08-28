import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/ui/HeroSection';
import ProductGrid from '@/components/products/ProductGrid';
import FeatureSection from '@/components/ui/FeatureSection';
import ContactSection from '@/components/ui/ContactSection';
import { products } from '@/data/products';
import { companyFeatures } from '@/data/company';

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Get featured products (first 4 products)
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar scrolled={scrolled} />
      
      <main className="flex-grow">
        <HeroSection />
        
        {/* Featured Products Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  核心产品
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  浙江新航电气专注于工业电气设备的研发与制造，提供高品质的软启动器、变频器等产品
                </p>
              </div>
            </motion.div>
            
            <ProductGrid products={featuredProducts} />
            
            <div className="text-center mt-12">
              <motion.a
                href="/products"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                查看全部产品
                <i className="fa-solid fa-arrow-right ml-2"></i>
              </motion.a>
            </div>
          </div>
        </section>
        
        {/* Company Features Section */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  公司优势
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  凭借先进的技术、严格的质量控制和专业的服务团队，我们为客户提供可靠的电气解决方案
                </p>
              </div>
            </motion.div>
            
            <FeatureSection features={companyFeatures} />
          </div>
        </section>
        
        {/* Contact CTA Section */}
        <ContactSection />
      </main>
      
      <Footer />
    </div>
  );
}