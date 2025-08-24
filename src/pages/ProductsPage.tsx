import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

// تعريف أيقونات SVG داخل الملف
const DashboardIcon = () => (
  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const AnalyticsIcon = () => (
  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

const CustomersIcon = () => (
  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const ProductsIcon = () => (
  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>
);

const OrdersIcon = () => (
  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);

const CalendarIcon = () => (
  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const ReportsIcon = () => (
  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const FinanceIcon = () => (
  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const SettingsIcon = () => (
  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

// مكون الشريط الجانبي
const Sidebar = ({ 
  searchQuery, 
  setSearchQuery, 
  handleSearch, 
  darkMode,
  isSidebarOpen,
  toggleSidebar
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  // إغلاق الشريط الجانبي عند النقر على رابط
  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      toggleSidebar();
    }
  };

  // تحديد إذا كان الرابط نشطًا بناءً على المسار الحالي
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <>
      {/* زر القائمة للجوال */}
      <button 
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 right-4 z-50 p-2 bg-blue-600 text-white rounded-md shadow-lg"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* طبقة التعتيم للجوال */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* الشريط الجانبي */}
      <div className={`fixed lg:static inset-y-0 right-0 transform ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out w-64 min-h-screen flex flex-col bg-white dark:bg-gray-800 shadow-xl z-40`}>
        {/* اللوغو */}
        <div className="p-5 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
              🛒
            </div>
            <div className="mr-3">
              <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400">سلة كلينك</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">متجرك الإلكتروني المتكامل</p>
            </div>
          </div>
          <button 
            onClick={toggleSidebar}
            className="lg:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* شريط البحث */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <form onSubmit={handleSearch} className="relative">
            <input 
              type="text" 
              placeholder="ابحث هنا..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-1.5 pl-9 pr-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-xs dark:bg-gray-700 dark:text-white"
            />
            <span className="absolute right-2.5 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
          </form>
        </div>

        {/* القائمة */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase">القائمة الرئيسية</div>
          <a 
            href="/dashboard" 
            className={`sidebar-item flex items-center px-4 py-3 rounded-lg mb-2 ${isActive('/dashboard') ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600 dark:border-blue-400' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            onClick={(e) => { e.preventDefault(); navigate('/dashboard'); handleLinkClick(); }}
          >
            <span className="ml-3"><DashboardIcon /></span>
            <span className="font-medium">لوحة التحكم</span>
          </a>
          <a 
            href="/analytics" 
            className={`sidebar-item flex items-center px-4 py-3 rounded-lg mb-2 ${isActive('/analytics') ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600 dark:border-blue-400' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            onClick={(e) => { e.preventDefault(); navigate('/analytics'); handleLinkClick(); }}
          >
            <span className="ml-3"><AnalyticsIcon /></span>
            <span className="font-medium">التحليلات</span>
          </a>
          <a 
            href="/clients" 
            className={`sidebar-item flex items-center px-4 py-3 rounded-lg mb-2 ${isActive('/clients') ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600 dark:border-blue-400' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            onClick={(e) => { e.preventDefault(); navigate('/clients'); handleLinkClick(); }}
          >
            <span className="ml-3"><CustomersIcon /></span>
            <span className="font-medium">العملاء</span>
          </a>
          <a 
            href="/products" 
            className={`sidebar-item flex items-center px-4 py-3 rounded-lg mb-2 ${isActive('/products') ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600 dark:border-blue-400' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            onClick={(e) => { e.preventDefault(); navigate('/products'); handleLinkClick(); }}
          >
            <span className="ml-3"><ProductsIcon /></span>
            <span className="font-medium">المنتجات</span>
          </a>
          <a 
            href="/orders" 
            className={`sidebar-item flex items-center px-4 py-3 rounded-lg mb-2 ${isActive('/orders') ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600 dark:border-blue-400' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            onClick={(e) => { e.preventDefault(); navigate('/orders'); handleLinkClick(); }}
          >
            <span className="ml-3"><OrdersIcon /></span>
            <span className="font-medium">الطلبات</span>
            <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full mr-auto">15</span>
          </a>
          <a 
            href="/calendar" 
            className={`sidebar-item flex items-center px-4 py-3 rounded-lg mb-2 ${isActive('/calendar') ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600 dark:border-blue-400' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            onClick={(e) => { e.preventDefault(); navigate('/calendar'); handleLinkClick(); }}
          >
            <span className="ml-3"><CalendarIcon /></span>
            <span className="font-medium">التقويم</span>
          </a>
          
          <div className="px-3 py-2 mt-4 text-xs font-semibold text-gray-400 uppercase">التقارير</div>
          <a 
            href="/reports" 
            className={`sidebar-item flex items-center px-4 py-3 rounded-lg mb-2 ${isActive('/reports') ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600 dark:border-blue-400' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            onClick={(e) => { e.preventDefault(); navigate('/reports'); handleLinkClick(); }}
          >
            <span className="ml-3"><ReportsIcon /></span>
            <span className="font-medium">التقارير</span>
          </a>
          <a 
            href="/finance" 
            className={`sidebar-item flex items-center px-4 py-3 rounded-lg mb-2 ${isActive('/finance') ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600 dark:border-blue-400' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            onClick={(e) => { e.preventDefault(); navigate('/finance'); handleLinkClick(); }}
          >
            <span className="ml-3"><FinanceIcon /></span>
            <span className="font-medium">المالية</span>
          </a>
          
          <div className="px-3 py-2 mt-4 text-xs font-semibold text-gray-400 uppercase">الإعدادات</div>
          <a 
            href="/settings" 
            className={`sidebar-item flex items-center px-4 py-3 rounded-lg mb-2 ${isActive('/settings') ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600 dark:border-blue-400' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
            onClick={(e) => { e.preventDefault(); navigate('/settings'); handleLinkClick(); }}
          >
            <span className="ml-3"><SettingsIcon /></span>
            <span className="font-medium">الإعدادات</span>
          </a>
        </nav>

        {/* صورة المتجر والمستخدم */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 mt-auto">
          <div className="flex items-center mb-3">
            <img 
              src="https://via.placeholder.com/40" 
              alt="Profile" 
              className="w-10 h-10 rounded-full"
            />
            <div className="mr-3">
              <p className="text-sm font-medium dark:text-white">متجر سلة كلينك</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">مدير النظام</p>
            </div>
          </div>
          <button className="w-full py-2 text-sm text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 ml-1 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            تسجيل الخروج
          </button>
        </div>
      </div>
    </>
  );
};

// مكون الهيدر
const Header = ({ darkMode, toggleDarkMode, toggleSidebar }) => {
  return (
    <header className={`${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b shadow-sm`}>
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center">
          {/* زر القائمة للشريط الجانبي على الجوال */}
          <button 
            onClick={toggleSidebar}
            className="lg:hidden mr-3 p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          <div>
            <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>مرحباً بعودتك!</h2>
            <p className={darkMode ? 'text-gray-400' : 'text-gray-500'}>هنا يمكنك إدارة متجرك سلة كلينك</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* زر الوضع المظلم */}
          <button 
            onClick={toggleDarkMode}
            className={`p-2 rounded-full ${darkMode ? 'bg-gray-700 text-yellow-400' : 'bg-gray-200 text-gray-700'}`}
          >
            {darkMode ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" />
              </svg>
            )}
          </button>

          {/* الرسائل */}
          <button className="relative p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <span className="absolute top-0 left-0 w-2 h-2 bg-blue-500 rounded-full"></span>
          </button>

          {/* الإشعارات */}
          <button className="relative p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-0 left-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          
          {/* صورة المتجر واسم المستخدم */}
          <div className="flex items-center space-x-2 border-r border-gray-200 dark:border-gray-700 pr-4">
            <div className="text-right">
              <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>محمد أحمد</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">مدير النظام</p>
            </div>
            <div className="relative">
              <img 
                src="https://via.placeholder.com/40" 
                alt="Profile" 
                className="w-10 h-10 rounded-full"
              />
              <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

// الصفحة الرئيسية للمنتجات
const ProductsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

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

  // بيانات الإحصائيات الخاصة بالمنتجات
  const statsData = [
    { title: 'إجمالي المنتجات', value: '156', change: '+12.5%', icon: '📦', color: 'blue' },
    { title: 'المنتجات المباعة', value: '1,265', change: '+18.3%', icon: '💰', color: 'green' },
    { title: 'منخفضة المخزون', value: '12', change: 'تحتاج إعادة تخزين', icon: '⚠️', color: 'orange' },
    { title: 'متوسط التقييم', value: '4.7/5', change: '+0.2', icon: '⭐', color: 'purple' }
  ];

  // بيانات المنتجات
  const productsData = [
    { id: 1, name: 'منتج مميز', category: 'فئة 1', price: '99.99 ر.س', stock: 50, status: 'متوفر' },
    { id: 2, name: 'منتج جديد', category: 'فئة 2', price: '149.99 ر.س', stock: 25, status: 'متوفر' },
    { id: 3, name: 'منتج شائع', category: 'فئة 1', price: '79.99 ر.س', stock: 100, status: 'متوفر' },
    { id: 4, name: 'منتج محدود', category: 'فئة 3', price: '199.99 ر.س', stock: 5, status: 'منخفض' },
    { id: 5, name: 'منتج متميز', category: 'فئة 2', price: '129.99 ر.س', stock: 75, status: 'متوفر' },
    { id: 6, name: 'منتج عادي', category: 'فئة 1', price: '59.99 ر.س', stock: 200, status: 'متوفر' }
  ];

  // معالجة البحث
  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    alert(`جاري البحث عن: ${searchQuery}`);
  }, [searchQuery]);

  // تبديل الوضع المظلم
  const toggleDarkMode = useCallback(() => {
    setDarkMode(!darkMode);
  }, [darkMode]);

  // تبديل حالة الشريط الجانبي
  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen(!isSidebarOpen);
  }, [isSidebarOpen]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">جاري تحميل البيانات...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex h-screen font-tajawal ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'}`} dir="rtl">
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

      {/* الشريط الجانبي */}
      <Sidebar 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        handleSearch={handleSearch}
        darkMode={darkMode}
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
      />

      {/* المحتوى الرئيسي */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* الهيدر المحسن */}
        <Header 
          darkMode={darkMode} 
          toggleDarkMode={toggleDarkMode}
          toggleSidebar={toggleSidebar}
        />

        {/* المحتوى */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-100 dark:bg-gray-900">
          {/* رسالة ترحيب */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-700 rounded-xl p-6 text-white mb-8">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold mb-2">إدارة المنتجات</h2>
                <p className="text-blue-100">هنا يمكنك إدارة منتجات متجرك سلة كلينك ومتابعة أدائها</p>
              </div>
              <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50">
                + إضافة منتج جديد
              </button>
            </div>
          </div>

          {/* بطاقات الإحصاءات */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsData.map((stat, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start">
                  <div>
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

          {/* جدول المنتجات */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold dark:text-white">قائمة المنتجات</h3>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="ابحث عن منتج..." 
                    className="py-2 pr-10 pl-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm dark:bg-gray-700 dark:text-white"
                  />
                  <span className="absolute right-3 top-2.5 text-gray-400 dark:text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </span>
                </div>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
                  تصفية
                </button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-right text-gray-500 dark:text-gray-400 text-sm border-b dark:border-gray-700">
                    <th className="pb-3 font-medium text-center">الحالة</th>
                    <th className="pb-3 font-medium">المخزون</th>
                    <th className="pb-3 font-medium">السعر</th>
                    <th className="pb-3 font-medium">الفئة</th>
                    <th className="pb-3 font-medium pr-4">اسم المنتج</th>
                  </tr>
                </thead>
                <tbody>
                  {productsData.map((product, index) => (
                    <tr key={index} className="border-b dark:border-gray-700 text-sm hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="py-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs ${
                          product.status === 'متوفر' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                          product.status === 'منخفض' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                          'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {product.status}
                        </span>
                      </td>
                      <td className="py-4 text-gray-500 dark:text-gray-400 text-center">{product.stock}</td>
                      <td className="py-4 text-gray-500 dark:text-gray-400">{product.price}</td>
                      <td className="py-4 text-gray-500 dark:text-gray-400">{product.category}</td>
                      <td className="py-4 pr-4 font-medium dark:text-white">{product.name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* قسم آخر للمحتوى */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* المنتجات الأكثر مبيعاً */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold dark:text-white">المنتجات الأكثر مبيعاً</h3>
                <button className="text-sm text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">عرض الكل</button>
              </div>
              <div className="space-y-4">
                {productsData.slice(0, 3).map((product, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="ml-3 bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full">
                        <span className="text-blue-500 dark:text-blue-400">📦</span>
                      </div>
                      <div>
                        <p className="font-medium dark:text-white">{product.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium dark:text-white">{product.price}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{product.stock} في المخزون</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* المنتجات المنخفضة المخزون */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold dark:text-white">المنتجات المنخفضة المخزون</h3>
                <button className="text-sm text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">عرض الكل</button>
              </div>
              <div className="space-y-4">
                {productsData.filter(p => p.status === 'منخفض').map((product, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="ml-3 bg-yellow-100 dark:bg-yellow-900/30 p-2 rounded-full">
                        <span className="text-yellow-500 dark:text-yellow-400">⚠️</span>
                      </div>
                      <div>
                        <p className="font-medium dark:text-white">{product.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{product.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-yellow-600 dark:text-yellow-400">{product.stock} فقط</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">تحتاج إعادة تخزين</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProductsPage;