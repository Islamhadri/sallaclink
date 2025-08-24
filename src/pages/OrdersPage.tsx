import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';

// الصفحة الرئيسية للطلبات
const OrdersPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOrderQuery, setSearchOrderQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // بيانات الإحصائيات الخاصة بالطلبات
  const statsData = [
    { title: 'إجمالي الطلبات', value: '265', change: '+8.2%', icon: '📦', color: 'blue', bgColor: 'bg-blue-500' },
    { title: 'طلبات قيد الانتظار', value: '32', change: '+5.1%', icon: '⏳', color: 'orange', bgColor: 'bg-blue-500' },
    { title: 'طلبات مكتملة', value: '198', change: '+12.7%', icon: '✅', color: 'green', bgColor: 'bg-blue-500' },
  ];

  const averageValueStat = { 
    title: 'متوسط القيمة', 
    value: '249.99 ر.س', 
    change: '+3.4%', 
    icon: '💰', 
    color: 'purple', 
    bgColor: 'bg-white dark:bg-gray-800' 
  };

  // بيانات الطلبات
  const ordersData = [
    { id: 1001, customer: 'أحمد محمد', date: '2025-08-15', amount: '299.99 ر.س', status: 'مكتمل', payment: 'مدفوع' },
    { id: 1002, customer: 'سارة عبدالله', date: '2025-08-14', amount: '549.99 ر.س', status: 'قيد التجهيز', payment: 'مدفوع' },
    { id: 1003, customer: 'فهد خالد', date: '2025-08-14', amount: '149.99 ر.س', status: 'مكتمل', payment: 'مدفوع' },
    { id: 1004, customer: 'لينا فارس', date: '2025-08-13', amount: '799.99 ر.س', status: 'ملغي', payment: 'معاد' },
    { id: 1005, customer: 'نواف سعد', date: '2025-08-13', amount: '199.99 ر.س', status: 'قيد التوصيل', payment: 'مدفوع' },
    { id: 1006, customer: 'ريم عبدالعزيز', date: '2025-08-12', amount: '399.99 ر.س', status: 'مكتمل', payment: 'مدفوع' }
  ];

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

  // معالجة البحث العام
  const handleSearch = useCallback((e) => {
    e.preventDefault();
    alert(`جاري البحث عن: ${searchQuery}`);
  }, [searchQuery]);

  // معالجة البحث في الطلبات
  const handleOrderSearch = useCallback((e) => {
    setSearchOrderQuery(e.target.value);
  }, []);

  // تصفية الطلبات بناءً على البحث
  const filteredOrders = ordersData.filter(order => 
    order.customer.includes(searchOrderQuery) || 
    order.id.toString().includes(searchOrderQuery) ||
    order.status.includes(searchOrderQuery)
  );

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
          .square-card {
            aspect-ratio: 1/1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            width: 230px;
            height: 230px;
          }
          @media (max-width: 768px) {
            .square-card {
              width: 155px;
              height: 155px;
            }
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
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold mb-2 dark:text-white">إدارة الطلبات</h2>
                <p className="text-gray-500 dark:text-gray-400">هنا يمكنك إدارة طلبات متجرك سلة كلينك ومتابعة تقدمها</p>
              </div>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium">
                + إنشاء طلب جديد
              </button>
            </div>
          </div>

          {/* بطاقات الإحصاءات - الصف الأول */}
          <div className="flex justify-center gap-3 mb-4">
            {statsData.map((stat, index) => (
              <div key={index} className={`square-card ${stat.bgColor} text-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow`}>
                <div className="flex flex-col justify-between h-full">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-medium text-blue-100">{stat.title}</p>
                    <div className="p-2 rounded-full bg-blue-400/30 text-white">
                      <span className="text-lg">{stat.icon}</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mt-2">{stat.value}</h3>
                    <div className="flex items-center mt-2 text-blue-100">
                      <span className="text-sm font-medium">{stat.change}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* بطاقة متوسط القيمة - الصف الثاني */}
          <div className="flex justify-center gap-3 mb-6">
            <div className={`square-card ${averageValueStat.bgColor} ${averageValueStat.bgColor.includes('blue') ? 'text-white' : 'text-gray-800 dark:text-white'} rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow`}>
              <div className="flex flex-col justify-between h-full">
                <div className="flex justify-between items-start">
                  <p className={`text-sm font-medium ${averageValueStat.bgColor.includes('blue') ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'}`}>
                    {averageValueStat.title}
                  </p>
                  <div className={`p-2 rounded-full ${
                    averageValueStat.bgColor.includes('blue') ? 'bg-blue-400/30 text-white' : 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'
                  }`}>
                    <span className="text-lg">{averageValueStat.icon}</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mt-2">{averageValueStat.value}</h3>
                  <div className={`flex items-center mt-2 ${averageValueStat.bgColor.includes('blue') ? 'text-blue-100' : 'text-purple-500'}`}>
                    <span className="text-sm font-medium">{averageValueStat.change}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* جدول الطلبات */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold dark:text-white">قائمة الطلبات</h3>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="ابحث عن طلب..." 
                    value={searchOrderQuery}
                    onChange={handleOrderSearch}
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
                    <th className="pb-3 font-medium text-center">طريقة الدفع</th>
                    <th className="pb-3 font-medium">المبلغ</th>
                    <th className="pb-3 font-medium">التاريخ</th>
                    <th className="pb-3 font-medium">العميل</th>
                    <th className="pb-3 font-medium pr-4">رقم الطلب</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order, index) => (
                    <tr key={index} className="border-b dark:border-gray-700 text-sm hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="py-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs ${
                          order.status === 'مكتمل' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                          order.status === 'قيد التجهيز' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                          order.status === 'قيد التوصيل' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                          'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs ${
                          order.payment === 'مدفوع' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {order.payment}
                        </span>
                      </td>
                      <td className="py-4 text-gray-500 dark:text-gray-400">{order.amount}</td>
                      <td className="py-4 text-gray-500 dark:text-gray-400">{order.date}</td>
                      <td className="py-4 text-gray-500 dark:text-gray-400">{order.customer}</td>
                      <td className="py-4 pr-4 font-medium dark:text-white">#{order.id}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* قسم آخر للمحتوى */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* الطلبات الحديثة */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold dark:text-white">الطلبات الحديثة</h3>
                <button className="text-sm text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">عرض الكل</button>
              </div>
              <div className="space-y-4">
                {ordersData.slice(0, 3).map((order, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="ml-3 bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full">
                        <span className="text-blue-500 dark:text-blue-400">📦</span>
                      </div>
                      <div>
                        <p className="font-medium dark:text-white">#{order.id}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{order.customer}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium dark:text-white">{order.amount}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{order.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* الطلبات التي تحتاج إلى عمل */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold dark:text-white">طلبات تحتاج إلى عمل</h3>
                <button className="text-sm text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">عرض الكل</button>
              </div>
              <div className="space-y-4">
                {ordersData.filter(o => o.status !== 'مكتمل' && o.status !== 'ملغي').map((order, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="ml-3 bg-yellow-100 dark:bg-yellow-900/30 p-2 rounded-full">
                        <span className="text-yellow-500 dark:text-yellow-400">⚠️</span>
                      </div>
                      <div>
                        <p className="font-medium dark:text-white">#{order.id}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{order.customer}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-yellow-600 dark:text-yellow-400">{order.status}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">تحتاج إلى متابعة</p>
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

export default OrdersPage;