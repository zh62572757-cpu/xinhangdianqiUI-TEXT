import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { products } from '@/data/products';
import { toast } from 'sonner';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [product, setProduct] = useState<any>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    if (!id) return;
    
    const foundProduct = products.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      document.title = `${foundProduct.name} - 新航电气`;
    } else {
      navigate('/products');
      toast.error('产品不存在');
    }
  }, [id, navigate]);
  
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <i className="fa-spinner fa-spin text-3xl text-blue-600 mb-4"></i>
          <p className="text-gray-600">加载产品中...</p>
        </div>
      </div>
    );
  }
  
  const handleInquiry = () => {
    toast.info(`已收到您对 ${product.name} 的询价请求，我们将尽快与您联系！`);
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar scrolled={scrolled} />
      
      <main className="flex-grow pt-24">
        {/* Breadcrumb Navigation */}
        <div className="bg-white py-4 shadow-sm">
          <div className="container mx-auto px-4 md:px-8">
            <nav className="text-sm text-gray-600">
              <a href="/" className="hover:text-blue-600">首页</a> &gt;
              <a href="/products" className="hover:text-blue-600 ml-2">产品中心</a> &gt;
              <a href={`/products?category=${product.category}`} className="hover:text-blue-600 ml-2">{product.category}</a> &gt;
              <span className="text-gray-900 ml-2">{product.name}</span>
            </nav>
          </div>
        </div>
        
        {/* Product Detail */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Product Images */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="bg-gray-100 rounded-xl overflow-hidden">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </motion.div>
              
              {/* Product Information */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                  {product.category}
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {product.name}
                </h1>
                <div className="text-2xl font-bold text-blue-600 mb-6">
                  {product.priceRange}
                </div>
                
                <p className="text-gray-700 mb-8 leading-relaxed">
                  {product.description}
                </p>
                
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center">
                    <div className="bg-blue-100 p-2 rounded-full mr-3">
                      <i className="fa-check text-blue-600"></i>
                    </div>
                    <span className="text-gray-700">品质保证</span>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-blue-100 p-2 rounded-full mr-3">
                      <i className="fa-truck text-blue-600"></i>
                    </div>
                    <span className="text-gray-700">全国配送</span>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-blue-100 p-2 rounded-full mr-3">
                      <i className="fa-shield text-blue-600"></i>
                    </div>
                    <span className="text-gray-700">一年质保</span>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-blue-100 p-2 rounded-full mr-3">
                      <i className="fa-headset text-blue-600"></i>
                    </div>
                    <span className="text-gray-700">专业服务</span>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleInquiry}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 flex-1"
                  >
                    <i className="fa-envelope mr-2"></i> 立即询价
                  </motion.button>
                  <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition-all duration-300">
                    <i className="fa-heart-o"></i>
                  </button>
                  <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition-all duration-300">
                    <i className="fa-share-alt"></i>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Product Details Tabs */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                {/* Tab Navigation */}
                <div className="border-b">
                  <div className="flex">
                    <button
                      className={`py-4 px-6 font-medium transition-colors ${
                        activeTab === 'overview'
                          ? 'text-blue-600 border-b-2 border-blue-600'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                      onClick={() => setActiveTab('overview')}
                    >
                      产品概述
                    </button>
                    <button
                      className={`py-4 px-6 font-medium transition-colors ${
                        activeTab === 'specifications'
                          ? 'text-blue-600 border-b-2 border-blue-600'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                      onClick={() => setActiveTab('specifications')}
                    >
                      技术参数
                    </button>
                    <button
                      className={`py-4 px-6 font-medium transition-colors ${
                        activeTab === 'applications'
                          ? 'text-blue-600 border-b-2 border-blue-600'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                      onClick={() => setActiveTab('applications')}
                    >
                      应用领域
                    </button>
                  </div>
                </div>
                
                {/* Tab Content */}
                <div className="p-6 md:p-8">
                  {activeTab === 'overview' && (
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">产品特点</h3>
                      <ul className="space-y-3 mb-8">
                        {product.features.map((feature: string, index: number) => (
                          <li key={index} className="flex items-start">
                            <i className="fa-check-circle text-blue-600 mt-1 mr-3"></i>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <div className="bg-blue-50 p-6 rounded-lg">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">产品简介</h3>
                        <p className="text-gray-700 leading-relaxed">
                          {product.description}
                        </p>
                      </div>
                    </div>
                  )}
                  
                  {activeTab === 'specifications' && (
                    <div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {Object.entries(product.specifications).map(([key, value]) => (
                          <div key={key} className="flex justify-between py-3 border-b border-gray-100">
                            <span className="text-gray-600">{key}</span>
                            <span className="font-medium text-gray-900">{value}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-8 bg-gray-50 p-6 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-2">注意事项</h4>
                        <ul className="space-y-2 text-gray-700">
                          <li className="flex items-start">
                            <i className="fa-exclamation-circle text-amber-500 mt-1 mr-3"></i>
                            <span>安装和使用前请仔细阅读产品说明书</span>
                          </li><li className="flex items-start">
                            <i className="fa-exclamation-circle text-amber-500 mt-1 mr-3"></i>
                            <span>请由专业电气人员进行安装和维护</span>
                          </li>
                          <li className="flex items-start">
                            <i className="fa-exclamation-circle text-amber-500 mt-1 mr-3"></i>
                            <span>使用环境应符合产品规定的条件</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}
                  
                  {activeTab === 'applications' && (
                    <div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        {product.applications.map((app: string, index: number) => (
                          <div key={index} className="bg-gray-50 p-4 rounded-lg">
                            <div className="text-blue-600 text-2xl mb-2">
                              <i className="fa-industry"></i>
                            </div>
                            <h4 className="font-semibold text-gray-900 mb-1">应用场景</h4>
                            <p className="text-gray-700">{app}</p>
                          </div>
                        ))}
                      </div>
                      
                      <div className="bg-blue-50 p-6 rounded-lg">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">定制解决方案</h3>
                        <p className="text-gray-700 mb-4">
                          我们可以根据您的具体需求，提供定制化的电气控制解决方案。无论是特殊电压等级、定制功能还是特定环境要求，我们都能为您量身定制。
                        </p>
                        <button
                          onClick={handleInquiry}
                          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                        >
                          获取定制方案
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </section>
        
        {/* Inquiry CTA */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="container mx-auto px-4 md:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                对 {product.name} 感兴趣？
              </h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
                填写询价表单，我们的专业工程师将为您提供详细的产品资料和技术支持
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleInquiry}
                className="bg-white text-blue-700 font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:shadow-lg"
              >
                立即询价
                <i className="fa-arrow-right ml-2"></i>
              </motion.button>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}