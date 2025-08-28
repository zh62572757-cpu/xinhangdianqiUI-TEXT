import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { contactInfo } from '@/data/company';

export default function ContactSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              让我们一起<br />
              <span className="text-blue-300">共创未来</span>
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              无论您有任何疑问或需求，我们的专业团队随时为您提供支持和服务。
              联系我们，获取定制化的电气控制解决方案。
            </p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <div className="bg-white/20 p-2 rounded-full mr-4">
                  <i className="fa-map-marker text-blue-300"></i>
                </div>
                <span>{contactInfo.address}</span>
              </li>
              <li className="flex items-center">
                <div className="bg-white/20 p-2 rounded-full mr-4">
                  <i className="fa-phone text-blue-300"></i>
                </div>
                <span>{contactInfo.phone}</span>
              </li>
              <li className="flex items-center">
                <div className="bg-white/20 p-2 rounded-full mr-4">
                  <i className="fa-envelope text-blue-300"></i>
                </div>
                <span>{contactInfo.email}</span>
              </li>
            </ul>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/contact"
                className="inline-block bg-white text-blue-700 font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:shadow-lg"
              >
                联系我们
                <i className="fa-arrow-right ml-2"></i>
              </Link>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-blue-400 rounded-full opacity-20 blur-3xl"></div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-blue-300 rounded-full opacity-20 blur-3xl"></div>
              <img 
                src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=professional%20business%20team%20meeting%20in%20modern%20office&sign=33342eea0d39090c51ff809007db7a05" 
                alt="Our Team"
                className="relative z-10 rounded-xl shadow-2xl w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}