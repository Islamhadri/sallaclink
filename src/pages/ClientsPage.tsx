import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

// استيراد المكونات من المجلد المخصص
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';

// تعريف نوع العميل
interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  orders: number;
  status: string;
  joinDate: string;
  image: string;
  gender: string;
  country: string;
  purchaseValue: number;
  lastPurchase: string;
}

// الصفحة الرئيسية للعملاء
const ClientsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [clients, setClients] = useState<Client[]>([]);
  const [filteredClients, setFilteredClients] = useState<Client[]>([]);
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
      
      // بيانات وهمية للعملاء مع بيانات إضافية
      const mockClients: Client[] = [
        { id: 1, name: 'أحمد محمد', email: 'ahmed@example.com', phone: '+966512345678', orders: 15, status: 'نشط', joinDate: '2025-05-15', image: 'https://via.placeholder.com/40', gender: 'ذكر', country: 'السعودية', purchaseValue: 1250, lastPurchase: '2024-11-15' },
        { id: 2, name: 'سارة عبدالله', email: 'sara@example.com', phone: '+966512345679', orders: 8, status: 'نشط', joinDate: '2025-07-22', image: 'https://via.placeholder.com/40', gender: 'أنثى', country: 'مصر', purchaseValue: 850, lastPurchase: '2024-11-10' },
        { id: 3, name: 'محمد علي', email: 'mohammed@example.com', phone: '+966512345680', orders: 23, status: 'نشط', joinDate: '2025-02-10', image: 'https://via.placeholder.com/40', gender: 'ذكر', country: 'الإمارات', purchaseValue: 2300, lastPurchase: '2024-11-05' },
        { id: 4, name: 'فاطمة إبراهيم', email: 'fatima@example.com', phone: '+966512345681', orders: 5, status: 'غير نشط', joinDate: '2025-09-05', image: 'https://via.placeholder.com/40', gender: 'أنثى', country: 'السعودية', purchaseValue: 450, lastPurchase: '2024-10-20' },
        { id: 5, name: 'خالد سعد', email: 'khaled@example.com', phone: '+966512345682', orders: 12, status: 'نشط', joinDate: '2025-03-18', image: 'https://via.placeholder.com/40', gender: 'ذكر', country: 'الكويت', purchaseValue: 1800, lastPurchase: '2024-11-12' },
        { id: 6, name: 'نورة عبدالرحمن', email: 'nora@example.com', phone: '+966512345683', orders: 3, status: 'غير نشط', joinDate: '2024-11-30', image: 'https://via.placeholder.com/40', gender: 'أنثى', country: 'عمان', purchaseValue: 300, lastPurchase: '2024-10-15' },
        { id: 7, name: 'عمر أحمد', email: 'omar@example.com', phone: '+966512345684', orders: 19, status: 'نشط', joinDate: '2025-01-25', image: 'https://via.placeholder.com/40', gender: 'ذكر', country: 'السعودية', purchaseValue: 2100, lastPurchase: '2024-11-08' },
        { id: 8, name: 'لينا حسن', email: 'lena@example.com', phone: '+966512345685', orders: 7, status: 'نشط', joinDate: '2025-08-12', image: 'https://via.placeholder.com/40', gender: 'أنثى', country: 'مصر', purchaseValue: 750, lastPurchase: '2024-11-01' },
        { id: 9, name: 'علي رضا', email: 'ali@example.com', phone: '+966512345686', orders: 11, status: 'نشط', joinDate: '2025-06-10', image: 'https://via.placeholder.com/40', gender: 'ذكر', country: 'الإمارات', purchaseValue: 1650, lastPurchase: '2024-10-25' },
        { id: 10, name: 'ريم خالد', email: 'reem@example.com', phone: '+966512345687', orders: 6, status: 'نشط', joinDate: '2025-10-15', image: 'https://via.placeholder.com/40', gender: 'أنثى', country: 'السعودية', purchaseValue: 600, lastPurchase: '2024-10-28' },
      ];
      
      setClients(mockClients);
      setFilteredClients(mockClients);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // تصفية العملاء عند البحث
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredClients(clients);
    } else {
      const filtered = clients.filter(client => 
        client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.phone.includes(searchQuery) ||
        client.country.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredClients(filtered);
    }
  }, [searchQuery, clients]);

  // معالجة البحث
  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
  }, [searchQuery]);

  // تبديل الوضع المظلم
  const toggleDarkMode = useCallback(() => {
    setDarkMode(!darkMode);
  }, [darkMode]);

  // تبديل حالة الشريط الجانبي
  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen(!isSidebarOpen);
  }, [isSidebarOpen]);

  // حذف عميل
  const handleDeleteClient = useCallback((id: number) => {
    if (window.confirm('هل أنت متأكد من حذف هذا العميل؟')) {
      const updatedClients = clients.filter(client => client.id !== id);
      setClients(updatedClients);
    }
  }, [clients]);

  // حذف جميع العملاء
  const handleDeleteAllClients = useCallback(() => {
    if (window.confirm('هل أنت متأكد من حذف جميع العملاء؟ لا يمكن التراجع عن هذا الإجراء.')) {
      setClients([]);
      setFilteredClients([]);
    }
  }, []);

  // إضافة عميل جديد
  const handleAddNewClient = useCallback(() => {
    const newClient: Client = {
      id: clients.length + 1,
      name: `عميل جديد ${clients.length + 1}`,
      email: `newclient${clients.length + 1}@example.com`,
      phone: '+966500000000',
      orders: 0,
      status: 'نشط',
      joinDate: new Date().toISOString().split('T')[0],
      image: 'https://via.placeholder.com/40',
      gender: 'ذكر',
      country: 'السعودية',
      purchaseValue: 0,
      lastPurchase: 'لم يتم بعد'
    };
    
    setClients([...clients, newClient]);
    alert('تم إضافة عميل جديد بنجاح!');
  }, [clients]);

  // تصدير بيانات العملاء كملف CSV
  const exportToCSV = useCallback(() => {
    const headers = ['معرف العميل', 'الاسم', 'البريد الإلكتروني', 'الجنس', 'قيمة الشراء', 'الدولة', 'تاريخ الشراء الأخير'];
    const data = clients.map(client => [
      client.id,
      client.name,
      client.email,
      client.gender,
      client.purchaseValue,
      client.country,
      client.lastPurchase
    ]);

    const csvContent = [
      headers.join(','),
      ...data.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', 'العملاء.csv');
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [clients]);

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
        />

        {/* المحتوى */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-100 dark:bg-gray-900">
          {/* رسالة ترحيب */}
          <div className="bg-white rounded-xl p-6 text-gray-800 mb-8 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold mb-2">عملاء متجرك</h2>
                <p className="text-gray-600">إدارة عملاء متجرك ومتابعة تفاعلهم مع منتجاتك</p>
              </div>
            </div>
          </div>

          {/* إحصائيات العملاء */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-blue-500 text-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-blue-100 text-sm">إجمالي العملاء</p>
                  <h3 className="text-2xl font-bold mt-1">{clients.length}</h3>
                  <div className="flex items-center mt-2 text-blue-100">
                    <span className="text-sm">+2 منذ الشهر الماضي</span>
                  </div>
                </div>
                <div className="p-3 rounded-full bg-blue-400 text-white">
                  <span className="text-xl">👥</span>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-500 text-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-blue-100 text-sm">العملاء النشطين</p>
                  <h3 className="text-2xl font-bold mt-1">{clients.filter(c => c.status === 'نشط').length}</h3>
                  <div className="flex items-center mt-2 text-blue-100">
                    <span className="text-sm">75% من إجمالي العملاء</span>
                  </div>
                </div>
                <div className="p-3 rounded-full bg-blue-400 text-white">
                  <span className="text-xl">✅</span>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-500 text-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-blue-100 text-sm">متوسط الطلبات للعميل</p>
                  <h3 className="text-2xl font-bold mt-1">{(clients.reduce((sum, client) => sum + client.orders, 0) / clients.length).toFixed(1)}</h3>
                  <div className="flex items-center mt-2 text-blue-100">
                    <span className="text-sm">+2.5 منذ الشهر الماضي</span>
                  </div>
                </div>
                <div className="p-3 rounded-full bg-blue-400 text-white">
                  <span className="text-xl">📊</span>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-500 text-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-blue-100 text-sm">عملاء جدد هذا الشهر</p>
                  <h3 className="text-2xl font-bold mt-1">1</h3>
                  <div className="flex items-center mt-2 text-blue-100">
                    <span className="text-sm">-2 منذ الشهر الماضي</span>
                  </div>
                </div>
                <div className="p-3 rounded-full bg-blue-400 text-white">
                  <span className="text-xl">🆕</span>
                </div>
              </div>
            </div>
          </div>

          {/* شريط البحث الرئيسي */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
              <div>
                <h3 className="text-lg font-semibold dark:text-white">البحث عن العملاء</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">ابحث عن العملاء بالاسم، البريد الإلكتروني، الهاتف أو أي معلومات أخرى</p>
              </div>
              <div className="flex-1 max-w-2xl">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="اكتب للبحث عن عميل..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full py-3 pl-12 pr-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  />
                  <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="极速0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0极速z" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* أزرار الإجراءات */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
              <div>
                <h3 className="text-lg font-semibold dark:text-white">إدارة العملاء</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">إجراءات سريعة لإدارة عملاء متجرك</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button 
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 flex items-center"
                  onClick={handleAddNewClient}
                >
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  إضافة عميل جديد
                </button>
                <button 
                  className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 flex items-center"
                  onClick={handleDeleteAllClients}
                >
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  حذف الجميع
                </button>
                <button 
                  className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 flex items-center"
                  onClick={exportToCSV}
                >
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  تصدير البيانات
                </button>
              </div>
            </div>
          </div>

          {/* تعريف رموز الجنس */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm mb-6 flex items-center justify-center">
            <div className="flex items-center space-x-6">
              <span className="text-sm font-medium dark:text-white">دلالات الألوان:</span>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <div className="w-6 h-6 rounded-full bg-blue-500 ml-2"></div>
                  <span className="text-sm">ذكر</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 rounded-full bg-pink-500 ml-2"></div>
                  <span className="text-sm">أنثى</span>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 rounded-full bg-gray-500 ml-2"></div>
                  <span className="text-sm">غير محدد</span>
                </div>
              </div>
            </div>
          </div>

          {/* جدول العملاء */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold dark:text-white">قائمة العملاء ({filteredClients.length})</h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-right text-gray-500 dark:text-gray-400 text-sm border-b dark:border-gray-700">
                    <th className="pb-3 font-medium text-center">الإجراءات</th>
                    <th className="pb-3 font-medium">تاريخ الشراء</th>
                    <th className="pb-3 font-medium">قيمة الشراء</th>
                    <th className="pb-3 font-medium">الدولة</th>
                    <th className="pb-3 font-medium">الجنس</th>
                    <th className="pb-3 font-medium">تاريخ الانضمام</th>
                    <th className="pb-3 font-medium">عدد الطلبات</th>
                    <th className="pb-3 font-medium">الحالة</th>
                    <th className="pb-3 font-medium">الهاتف</th>
                    <th className="pb-3 font-medium">البريد الإلكتروني</th>
                    <th className="pb-3 font-medium pr-4">العميل</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredClients.map((client) => (
                    <tr key={client.id} className="border-b dark:border-gray-700 text-sm hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="py-4 text-center">
                        <div className="flex justify-center space-x-2">
                          <button className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                          <button className="text-green-500 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button 
                            className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                            onClick={() => handleDeleteClient(client.id)}
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21极速H7.862a2 2 极速0 01-1.995-1.858L5 7m5 4v6极速m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                      <td className="py-4 text-gray-500 dark:text-gray-400">{client.lastPurchase}</td>
                      <td className="py-4 text-gray-500 dark:text-gray-400">{client.purchaseValue} ر.س</td>
                      <td className="py-4 text-gray-500 dark:text-gray-400">{client.country}</td>
                      <td className="py-4 text-center">
                        <div className="flex justify-center">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                            client.gender === 'أنثى' ? 'bg-pink-500' : 
                            client.gender === 'ذكر' ? 'bg-blue-500' : 'bg-gray-500'
                          }`} title={client.gender}>
                            {client.gender === 'أنثى' ? '♀' : client.gender === 'ذكر' ? '♂' : '؟'}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-gray-500 dark:text-gray-400">{client.joinDate}</td>
                      <td className="py-4 text-gray-500 dark:text-gray-400">{client.orders}</td>
                      <td className="py-4">
                        <span className={`px-3 py-1 rounded-full text-xs ${
                          client.status === 'نشط' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                          'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {client.status}
                        </span>
                      </td>
                      <td className="py-4 text-gray-500 dark:text-gray-400">{client.phone}</td>
                      <td className="py-4 text-gray-500 dark:text极速-gray-400">{client.email}</td>
                      <td className="py-4 pr-4">
                        <div className="flex items-center">
                          <div className="ml-3">
                            <p className="font-medium dark:text-white">{client.name}</p>
                          </div>
                          <img 
                            src={client.image} 
                            alt={client.name} 
                            className="w-10 h-10 rounded-full"
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* تذييل الجدول - الترقيم */}
            <div className="flex justify-between items-center mt-6">
              <p className="text-gray-500 dark:text-gray-400 text-sm">عرض 1 إلى {filteredClients.length} من {filteredClients.length} نتائج</p>
              <div className="flex space-x-2">
                <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm">
                  السابق
                </button>
                <button className="px-3 py-1 bg-blue-500 text-white rounded-md text-sm">
                  1
                </button>
                <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm">
                  التالي
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ClientsPage;