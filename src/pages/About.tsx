import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { companyInfo, certificates } from '@/data/company';

export default function About() {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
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
              <h1 className="text-3xl md:text-5xl font-bold mb-4">关于我们</h1>
              <p className="text-xl text-blue-100 max-w-2xl">
                浙江新航电气有限公司 - 专业的工业电气控制解决方案提供商
              </p>
            </motion.div>
          </div>
        </section>
        
        {/* Company Overview */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                  公司简介
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {companyInfo.introduction}
                </p>
                <p className="text-gray-700 mb-8 leading-relaxed">
                  公司拥有现代化的生产基地和先进的生产设备，严格执行ISO9001质量管理体系，确保产品质量稳定可靠。产品已通过CCC、CE、MA等多项认证，畅销全国各地，并出口到东南亚、中东、非洲等多个国家和地区。
                </p>
                
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="text-xl font-bold text-blue-600 mb-1">2005年</h3>
                    <p className="text-gray-700">公司成立</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="text-xl font-bold text-blue-600 mb-1">50000+</h3>
                    <p className="text-gray-700">成功案例</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="text-xl font-bold text-blue-600 mb-1">50+</h3>
                    <p className="text-gray-700">专业技术人员</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="text-xl font-bold text-blue-600 mb-1">10000㎡</h3>
                    <p className="text-gray-700">生产基地</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="relative">
                  <div className="absolute -top-6 -left-6 w-40 h-40 bg-blue-400 rounded-full opacity-20 blur-2xl"></div>
                  <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-blue-300 rounded-full opacity-20 blur-2xl"></div>
                  <img 
                    src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=modern%20electrical%20manufacturing%20factory%20interior&sign=b30dbc8b72f7a74343d52d9d41b470bc" 
                    alt="新航电气生产基地"
                    className="relative z-10 rounded-xl shadow-xl w-full h-auto"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Company Culture */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                企业文化
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                我们的核心价值观和经营理念，指导着公司的发展方向和员工的行为准则
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-sm text-center"
              >
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fa-eye text-2xl text-blue-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">企业愿景</h3>
                <p className="text-gray-700">{companyInfo.vision}</p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-sm text-center"
              >
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fa-bullseye text-2xl text-blue-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">企业使命</h3>
                <p className="text-gray-700">{companyInfo.mission}</p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-sm text-center"
              >
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fa-heart text-2xl text-blue-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">企业价值观</h3>
                <ul className="text-gray-700 text-left">
                  {companyInfo.values.map((value, index) => (
                    <li key={index} className="flex items-center mb-1">
                      <i className="fa-check text-blue-600 mr-2"></i>
                      {value}
                    </li>
                  ))}
                </ul>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-sm text-center"
              >
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fa-lightbulb text-2xl text-blue-600"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">经营理念</h3>
                <p className="text-gray-700">以质量求生存，以创新求发展，以服务求信誉，以管理求效益</p>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Certifications */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                资质认证
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                我们的产品和服务获得了多项权威认证，证明了我们的专业能力和品质保证
              </p>
            </motion.div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {certificates.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 p-6 rounded-xl text-center hover:shadow-md transition-shadow"
                >
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fa-certificate text-2xl text-blue-600"></i>
                  </div>
                  <h3 className="text-gray-900 font-semibold mb-1">{cert.name}</h3>
                  <p className="text-blue-600">{cert.year}年</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}