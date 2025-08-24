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
    <div className={`fixed top-4 right-4 z-50 ${bgColor} text-white px-6 py-4 rounded-lg shadow-lg flex items-center justify-between space极速加速器-x-4`}>
      <span>{message}</span>
      <button onClick={onClose} className="text-white hover:text-gray-200">
        ✕
      </button>
    </div>
  );
};

// مكون مخطط إحصائي
const ChartCard = ({ title, value, change, period, children }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold dark:text-white">{title}</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{period}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold dark:text-white">{value}</p>
          <p className={`text-sm ${change.includes('+') ? 'text-green-500' : 'text-red-500'}`}>
            {change}
          </p>
        </div>
      </div>
      {children}
    </div>
  );
};

// مكون تصفية التقارير
const ReportFilters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    period: 'month',
    category: 'all',
    sortBy: 'date'
  });

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-6">
      <h3 className="text-lg font-semibold dark:text-white mb-4">تصفية التقارير</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">الفترة الزمنية</label>
          <select 
            value={filters.period}
            onChange={(e) => handleFilterChange('period', e.target.value)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
          >
            <option value="week">أسبوع</option>
            <option value="month">شهر</option>
            <option value="quarter">ربع سنة</option>
            <option value="year">سنة</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">الفئة</label>
          <select 
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
          >
            <option value="all">الكل</option>
            <option value="sales">المبيعات</option>
            <option value="orders">الطلبات</option>
            <option value="customers">العملاء</option>
            <option value="products">المنتجات</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">ترتيب حسب</label>
          <select 
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
          >
            <option value="date">التاريخ</option>
            <option value="value">القيمة</option>
            <option value="growth">معدل النمو</option>
          </select>
        </div>
      </div>
    </div>
  );
};

// مكون جدول البيانات
const DataTable = ({ title, data, columns }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold dark:text-white mb-4">{title}</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-right">
          <thead>
            <tr className="border-b dark:border-gray-700">
              {columns.map((column, index) => (
                <th key={index} className="pb-3 px-4 font-medium text-gray-500 dark:text-gray-400">
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-b dark:border-gray-700">
                {columns.map((column, colIndex) => (
                  <td key={colIndex} className="py-3 px-4">
                    {row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Analytics = () => {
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

  // معالجة البحث
  const handleSearch = useCallback((e) => {
    e.preventDefault();
    alert(`جاري البحث عن: ${searchQuery}`);
  }, [searchQuery]);

  // تبديل الوضع المظلم
  const toggleDarkMode = useCallback(() => {
    setDarkMode(!darkMode);
  }, [darkMode]);

  // معالجة تغيير الفلتر
  const handleFilterChange = (filters) => {
    showToaster('تم تطبيق عوامل التصفية المحددة');
  };

  // بيانات للجداول
  const topProductsData = [
    { product: 'منتج A', sales: '245', revenue: '24,500 ر.س', growth: '+12.5%' },
    { product: 'منتج B', sales: '189', revenue: '18,900 ر.س', growth: '+8.3%' },
    { product: 'منتج C', sales: '156', revenue: '15,600 ر.س', growth: '+5.7%' },
    { product: 'منتج D', sales: '132', revenue: '13,200 ر.س', growth: '+3.2%' },
    { product: 'منتج E', sales: '98', revenue: '9,800 ر.س', growth: '+1.8%' }
  ];

  const topProductsColumns = [
    { key: 'product', header: 'المنتج' },
    { key: 'sales', header: 'المبيعات' },
    { key: 'revenue', header: 'الإيرادات' },
    { key: 'growth', header: 'النمو' }
  ];

  const customerSegmentsData = [
    { segment: 'عملاء جدد', count: '452', percentage: '32%', value: '45,200 ر.س' },
    { segment: 'عملاء متكررين', count: '689', percentage: '48%', value: '68,900 ر.س' },
    { segment: 'عملاء VIP', count: '125', percentage: '9%', value: '37,500 ر.س' },
    { segment: 'عملاء غير نشطين', count: '142', percentage: '11%', value: '7,100 ر.س' }
  ];

  const customerSegmentsColumns = [
    { key: 'segment', header: 'الشريحة' },
    { key: 'count', header: 'العدد' },
    { key: 'percentage', header: 'النسبة' },
    { key: 'value', header: 'القيمة' }
  ];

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
          .chart-placeholder {
            background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
            background-size: 200% 100%;
            animation: loading 1.5s infinite;
          }
          .dark .chart-placeholder {
            background: linear-gradient(90deg, #374151 25%, #4b5563 50%, #374151 75%);
            background-size: 200% 100%;
            animation: loading 1.5s infinite;
          }
          @keyframes loading {
            0% {
              background-position: 200% 0;
            }
            100% {
              background-position: -200% 0;
            }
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
            <h2 className="text-2xl font-bold dark:text-white">التقارير والتحليلات</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-2">رؤية شاملة لأداء متجرك وإحصائيات المبيعات</p>
          </div>

          {/* تصفية التقارير */}
          <ReportFilters onFilterChange={handleFilterChange} />

          {/* بطاقات الإحصاءات السريعة */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">إجمالي المبيعات</p>
                  <h3 className="text-2xl font-bold mt-1 dark:text-white">245,800 ر.س</h3>
                  <div className="flex items-center mt-2 text-green-500">
                    <span className="text-sm">+22.4%</span>
                  </div>
                </div>
                <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                  <span className="text-xl">💰</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">عدد الطلبات</p>
                  <h3 className="text-2xl font-bold mt-1 dark:text-white">1,245</h3>
                  <div className="flex items-center mt-2 text-green-500">
                    <span className="text-sm">+12.5%</span>
                  </div>
                </div>
                <div className="p-3 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                  <span className="text-xl">📦</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">العملاء الجدد</p>
                  <h3 className="text-2xl font-bold mt-1 dark:text-white">452</h3>
                  <div className="flex items-center mt-2 text-green-500">
                    <span className="text-sm">+18.3%</span>
                  </div>
                </div>
                <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                  <span className="text-xl">👥</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">متوسط قيمة الطلب</p>
                  <h3 className="text-2xl font-bold mt-1 dark:text-white">540 ر.س</h3>
                  <div className="flex items-center mt-2 text-green-500">
                    <span className="text-sm">+5.3%</span>
                  </div>
                </div>
                <div className="p-3 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                  <span className="text-xl">🧾</span>
                </div>
              </div>
            </div>
          </div>

          {/* المخططات الإحصائية */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <ChartCard 
              title="مبيعات الشهر" 
              value="124,500 ر.س" 
              change="+18.2%" 
              period="أخر 30 يوم"
            >
              <div className="h-64 chart-placeholder rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400">
                رسم بياني للمبيعات الشهرية
              </div>
            </ChartCard>

            <ChartCard 
              title="توزيع العملاء" 
              value="2,458" 
              change="+12.7%" 
              period="حتى الآن"
            >
              <div className="h-64 chart-placeholder rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400">
                رسم بياني لتوزيع العملاء
              </div>
            </ChartCard>
          </div>

          {/* جداول البيانات */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <DataTable 
              title="أفضل المنتجات مبيعاً"
              data={topProductsData}
              columns={topProductsColumns}
            />

            <DataTable 
              title="شرائح العملاء"
              data={customerSegmentsData}
              columns={customerSegmentsColumns}
            />
          </div>

          {/* تقرير الأداء */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-8">
            <h3 className="text-lg font-semibold dark:text-white mb-4">تقرير أداء المتجر</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-2xl font-bold dark:text-white">4.8/5</p>
                <p className="text-gray-600 dark:text-gray-300">تقييم العملاء</p>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-2xl font-bold dark:text-white">98.2%</p>
                <p className="text-gray-600 dark:text-gray-300">معدل التوصيل</p>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-2xl font-bold dark:text-white">2.4%</p>
                <p className="text-gray-600 dark:text-gray-300">معدل الإرجاع</p>
              </div>
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-2xl font-bold dark:text-white">4.3%</p>
                <p className="text-gray-600 dark:text-gray-300">معدل التحويل</p>
              </div>
            </div>
          </div>

          {/* تحميل التقارير */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold dark:text-white mb-4">تحميل التقارير</h3>
            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium">
                تقرير المبيعات (PDF)
              </button>
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium">
                تقرير العملاء (Excel)
              </button>
              <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium">
                تقرير المنتجات (CSV)
              </button>
            </div>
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

export default Analytics;