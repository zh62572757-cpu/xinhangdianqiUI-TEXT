import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { companyInfo } from '@/data/company';

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-600/70 z-10"></div>
        <img 
          src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=industrial%20electric%20control%20system%20with%20modern%20factory%20background&sign=dfd51cd726ac9759fc74b7bc01da94cd" 
          alt="Industrial Electrical Control System" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Hero Content */}
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              智能电气控制<br />
              <span className="text-blue-300">解决方案提供商</span>
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-xl text-gray-100 mb-8">
              {companyInfo.introduction.substring(0, 150)}
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
          >
            <Link 
              to="/products"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 text-center"
            >
              浏览产品
              <i className="fa-arrow-right ml-2"></i>
            </Link>
            <Link 
              to="/contact"
              className="bg-transparent border-2 border-white hover:bg-white/10 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 text-center"
            >
              联系我们
              <i className="fa-envelope ml-2"></i>
            </Link>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <a href="#products" className="text-white opacity-80 hover:opacity-100 transition-opacity">
          <i className="fa-chevron-down text-2xl"></i>
        </a>
      </motion.div>
    </section>
  );
}