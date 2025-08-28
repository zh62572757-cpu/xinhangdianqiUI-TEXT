import { Link } from 'react-router-dom';
import { companyInfo, contactInfo } from '@/data/company';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <div className="text-2xl font-bold text-blue-400 mr-2">
                <i className="fa-bolt"></i>
              </div>
              <span className="text-xl font-bold">新航电气</span>
            </div>
            <p className="text-gray-400 mb-4">
              {companyInfo.introduction.substring(0, 100)}...
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <i className="fa-weixin text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <i className="fa-weibo text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <i className="fa-linkedin text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <i className="fa-youtube text-xl"></i>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">首页</Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-white transition-colors">产品中心</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">关于我们</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">联系方式</Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">技术支持</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">新闻资讯</a>
              </li>
            </ul>
          </div>
          
          {/* Product Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">产品分类</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">软启动柜</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">软启动器</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">自耦启动柜</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">变频器</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">矿用软启动柜</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">矿用软启动器</a>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">联系我们</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <i className="fa-map-marker text-blue-400 mt-1 mr-3"></i>
                <span className="text-gray-400">{contactInfo.address}</span>
              </li>
              <li className="flex items-center">
                <i className="fa-phone text-blue-400 mr-3"></i>
                <span className="text-gray-400">{contactInfo.phone}</span>
              </li>
              <li className="flex items-center">
                <i className="fa-fax text-blue-400 mr-3"></i>
                <span className="text-gray-400">{contactInfo.fax}</span>
              </li>
              <li className="flex items-center">
                <i className="fa-envelope text-blue-400 mr-3"></i>
                <span className="text-gray-400">{contactInfo.email}</span>
              </li>
              <li className="flex items-center">
                <i className="fa-clock text-blue-400 mr-3"></i>
                <span className="text-gray-400">{contactInfo.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>
        
        <hr className="border-gray-800 mb-8" />
        
        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} 浙江新航电气有限公司. 保留所有权利.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-gray-300 text-sm">隐私政策</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-sm">使用条款</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-sm">网站地图</a>
          </div>
        </div>
      </div>
    </footer>
  );
}