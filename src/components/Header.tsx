import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Header = ({ darkMode, toggleDarkMode, toggleSidebar }) => {
  const navigate = useNavigate();

  // تطبيق الوضع المظلم على مستوى الصفحة كاملة
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // الانتقال إلى صفحة البروفايل
  const handleProfileClick = () => {
    navigate('/profile');
  };

  return (
    <header className={`${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-blue-900 border-blue-800'} border-b shadow-sm py-2`}>
      <div className="flex items-center justify-between p-3">
        {/* الجزء الأيسر: الشعار */}
        <div className="flex items-center">
          <img 
            src="/sallalogo.jpg" 
            alt="سلة كلينك" 
            className="h-8 w-8 ml-3"
          />
          <span className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-white'}`}>
            سلة كلينك
          </span>
        </div>
        
        {/* الجزء الأيمن: العناصر التفاعلية */}
        <div className="flex items-center space-x-6">
          {/* زر الوضع المظلم */}
          <button 
            onClick={toggleDarkMode}
            className={`p-2 rounded-full ${darkMode ? 'bg-gray-700 text-yellow-400' : 'bg-blue-700 text-yellow-300'}`}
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

          {/* أيقونة الإشعارات */}
          <button className={`p-2 rounded-full ${darkMode ? 'bg-gray-700 text-white' : 'bg-blue-700 text-white'} relative`}>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 text-xs flex items-center justify-center">3</span>
          </button>

          {/* صورة واسم الحساب - قابلة للنقر */}
          <div 
            className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={handleProfileClick}
          >
            <img 
              src="https://randomuser.me/api/portraits/men/1.jpg" 
              alt="Profile" 
              className="w-8 h-8 rounded-full border-2 border-blue-400"
            />
            <span className={darkMode ? 'text-white' : 'text-white'}>Saed</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default React.memo(Header);