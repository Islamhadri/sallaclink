import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

// استيراد المكونات من المجلد المخصص
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import Footer from '@/components/Footer';

// مكون Toaster للإشعارات
const Toaster = ({ message, type = 'info', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'info' ? 'bg-blue-500' : 'bg-green-500';

  return (
    <div className={`fixed top-4 right-4 z-50 ${bgColor} text-white px-6 py-4 rounded-lg shadow-lg flex items-center justify-between space-x-4`}>
      <span>{message}</span>
      <button onClick={onClose} className="text-white hover:text-gray-200">
        ✕
      </button>
    </div>
  );
};

// مكون الأسئلة الشائعة
const FAQSection = ({ showToaster }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqItems = [
    {
      question: 'كيف يمكنني إدارة المنتجات؟',
      answer: 'يمكنك الذهاب إلى قسم "المنتجات" من القائمة الجانبية لإضافة، تعديل أو حذف المنتجات في متجرك.'
    },
    {
      question: 'كيف أتتبع الطلبات؟',
      answer: 'يوجد قسم "الطلبات" حيث يمكنك رؤية جميع الطلبات وتحديث حالتها وتتبع شحنها.'
    },
    {
      question: 'كيف أرى تقارير المبيعات؟',
      answer: 'يتوفر قسم "التقارير" الذي يعرض تحليلات مفصلة عن مبيعاتك وأداء متجرك.'
    },
    {
      question: 'كيف أعدل إعدادات المتجر؟',
      answer: 'يمكنك الذهاب إلى "الإعدادات" لتعديل معلومات متجرك، وسائل الدفع، والشحن وغيرها.'
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
    showToaster('تم فتح سؤال شائع: ' + faqItems[index].question);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-6">
      <h3 className="text-lg font-semibold dark:text-white mb-4">الأسئلة الشائعة</h3>
      <div className="space-y-3">
        {faqItems.map((item, index) => (
          <div key={index} className="border-b dark:border-gray-700 pb-3">
            <button
              className="flex justify-between items-center w-full text-right py-2 font-medium text-blue-600 dark:text-blue-400"
              onClick={() => toggleFAQ(index)}
            >
              <span>{item.question}</span>
              <svg 
                className={`w-4 h-4 transform ${activeIndex === index ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {activeIndex === index && (
              <div className="py-3 text-gray-600 dark:text-gray-300">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// مكون اتصل بنا
const ContactSection = ({ showToaster }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // هنا يمكن إضافة منطق إرسال الرسالة
    showToaster('شكراً لتواصلكم! سنرد عليكم في أقرب وقت.', 'success');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="bg-white dark:bg-gray-极速加速器800 rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold dark:text-white mb-4">اتصل بنا</h3>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">الاسم</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">البريد الإلكتروني</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
              required
            />
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">الرسالة</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
        >
          إرسال الرسالة
        </button>
      </form>
    </div>
  );
};

// مكون مزودي الخدمات
const ServiceProviders = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm h-full">
      <div className="flex justify-between items-start h-full">
        <div className="flex-1">
          <p className="text-gray-500 dark:text-gray-400 text-sm">مزودي الخدمات النشطين</p>
          <h3 className="text-2xl font-bold mt-1 dark:text-white">4/6</h3>
          <div className="flex items-center mt-2 text-green-500">
            <span className="text-sm">+2 منذ الشهر الماضي</span>
          </div>
        </div>
        <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
          <span className="text-xl">🤝</span>
        </div>
      </div>
    </div>
  );
};

// مكون الاشتراك
const SubscriptionSection = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border-l-4 border-blue-500">
      <h3 className="text-xl font-bold dark:text-white mb-4">اشتراكك الحالي</h3>
      
      <div className="border-b border-gray-200 dark:border-gray-700 mb-4"></div>
      
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600 dark:text-gray-300">الباقة:</span>
          <span className="font-semibold text-blue-600 dark:text-blue-400">الباقة الذهبية</span>
        </div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600 dark:text-gray-300">تنتهي في:</span>
          <span className="font-semibold">2025</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600 dark:text-gray-300">الحالة:</span>
          <span className="px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full text-sm">نشط</span>
        </div>
      </div>
      
      <div className="border-b border-gray-200 dark:border-gray-700 mb-4"></div>
      
      <h4 className="font-medium dark:text-white mb-2">مميزات الاشتراك:</h4>
      <ul className="text-gray-600 dark:text-gray-300 mb-4 space-y-1">
        <li>• منتجات غير محدودة</li>
        <li>• دعم فني 24/7</li>
        <li>• تقارير متقدمة وتحليلات</li>
        <li>• تخزين صور بسعة عالية</li>
      </ul>
      
      <div className="flex space-x-3">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex-1">
          ترقية الاشتراك
        </button>
        <button className="bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white px-4 py-2 rounded-lg font-medium transition-colors flex-1">
          تجديد الاشتراك
        </button>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [toaster, setToaster] = useState({ show: false, message: '', type: 'info' });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // تحديد إذا كان الرابط نشطًا بناءً على المسار الحالي
  const isActive = (path) => {
    return location.pathname === path;
  };

  // تطبيق تأثير الوضع المظلم على body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // محاكاة تحميل البيانات
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // عرض إشعار Toaster
  const showToaster = (message, type = 'info') => {
    setToaster({ show: true, message, type });
  };

  // إخفاء إشعار Toaster
  const hideToaster = () => {
    setToaster({ show: false, message: '', type: 'info' });
  };

  // تبديل حالة الشريط الجانبي
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // بيانات الإحصائيات (الصف الأول)
  const topStatsData = [
    { title: 'إجمالي الطلبات', value: '452', change: '+12.5%', icon: '📦', color: 'blue' },
    { title: 'إجمالي العملاء', value: '12,521', change: '+18.3%', icon: '👥', color: 'green' },
    { title: 'إجمالي الإيرادات', value: '245,800 ر.س', change: '+22.4%', icon: '💰', color: 'purple' }
  ];

  // بيانات الإحصائيات (الصف الثاني)
  const bottomStatsData = [
    { title: 'المنتجات النشطة', value: '1,245', change: '+8.7%', icon: '🛍️', color: 'orange' },
    { title: 'نسبة التحويل', value: '4.8%', change: '+1.2%', icon: '📊', color: 'red' },
    { title: 'متوسط قيمة الطلب', value: '540 ر.س', change: '+5.3%', icon: '🧾', color: 'indigo' }
  ];

  // معالجة البحث
  const handleSearch = useCallback((e) => {
    e.preventDefault();
    alert(`جاري البحث عن: ${searchQuery}`);
  }, [searchQuery]);

  // تبديل الوضع المظلم
  const toggleDarkMode = useCallback(() => {
    setDarkMode(!darkMode);
  }, [darkMode]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border极速加速器-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">جاري تحميل البيانات...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col min-h-screen font-tajawal ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'}`} dir="rtl">
      {/* إضافة styles مخصصة للخط والانيميشن */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@200;300;400;500;700;800;900&display=swap');
          .font-tajawal {
            font-family: 'Tajawal', sans-serif;
          }
          .sidebar-item {
            transition: all 0.3s ease;
          }
          .sidebar-item:hover {
            transform: translateX(-5px);
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          }
        `}
      </style>

      {/* Toaster للإشعارات */}
      {toaster.show && (
        <Toaster 
          message={toaster.message} 
          type={toaster.type} 
          onClose={hideToaster} 
        />
      )}

      {/* الهيدر */}
      <Header 
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        toggleSidebar={toggleSidebar}
      />

      {/* المحتوى الرئيسي مع الشريط الجانبي */}
      <div className="flex flex-row-reverse flex-1 overflow-hidden">
        {/* المحتوى الرئيسي */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-100 dark:bg-gray-900">
          {/* جملة الترحيب في إطار أبيض */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-6 border-l-4 border-blue-500">
            <h2 className="text-2xl font-bold dark:text-white">مرحباً بعودتك في سلة كلينك</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-2">نتمنى لك يومًا منتجًا مليئًا بالإنجازات والأرباح</p>
          </div>

          {/* بطاقات الإحصاءات - الصف الأول */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {topStatsData.map((stat, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow h-full">
                <div className="flex justify-between items-start h-full">
                  <div className="flex-1">
                    <p className="text-gray-500 dark:text-gray-400 text-sm">{stat.title}</p>
                    <h3 className="text-2xl font-bold mt-1 dark:text-white">{stat.value}</h3>
                    <div className={`flex items-center mt-2 ${stat.color === 'blue' || stat.color === 'green' ? 'text-green-500' : 'text-gray-500 dark:text-gray-400'}`}>
                      <span className="text-sm">{stat.change}</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-full ${
                    stat.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' :
                    stat.color === 'green' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' :
                    stat.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' :
                    'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400'
                  }`}>
                    <span className="text-xl">{stat.icon}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* بطاقات الإحصاءات - الصف الثاني */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid极速加速器-cols-3 gap-6 mb-8">
            {bottomStatsData.map((stat, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow h-full">
                <div className="flex justify-between items-start h-full">
                  <div className="flex-1">
                    <p className="text-gray-500 dark:text-gray-400 text极速加速器-sm">{stat.title}</p>
                    <h3 className="text-2xl font-bold mt-1 dark:text-white">{stat.value}</h3>
                    <div className={`flex items-center mt-2 ${stat.color === 'blue' || stat.color === 'green' ? 'text-green-500' : 'text-gray-500 dark:text-gray-400'}`}>
                      <span className="text-sm">{stat.change}</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-full ${
                    stat.color === 'orange' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400' :
                    stat.color === 'red' ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' :
                    'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                  }`}>
                    <span className="text-xl">{stat.icon}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* قسم مزودي الخدمات */}
          <div className="grid grid-cols-1 gap-6 mb-8">
            <ServiceProviders />
          </div>

          {/* قسم الاشتراك */}
          <div className="grid grid-cols-1 gap-6 mb-8">
            <SubscriptionSection />
          </div>

          {/* الأسئلة الشائعة واتصل بنا */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <FAQSection showToaster={showToaster} />
            <ContactSection showToaster={showToaster} />
          </div>
        </div>

        {/* الشريط الجانبي */}
        <Sidebar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          handleSearch={handleSearch}
          darkMode={darkMode}
          isSidebarOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
          isActive={isActive}
        />
      </div>

      {/* الفوتر */}
      <Footer />
    </div>
  );
};

export default Dashboard;