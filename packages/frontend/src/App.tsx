import { useEffect, useState } from 'react';
import './App.css';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { AuthenticationScreen } from './MainMenu/CoreAndIntegration/Components/Login/AuthenticationScreen';
import { AuthProvider } from './MainMenu/CoreAndIntegration/Components/Login/AuthProvider';
import { Accesibility } from './Common/Components/BaseComponents/Accesibility';
import { VoiceCommand } from './VoiceAssistant';
import PricingConfigurationPage from './MainMenu/Billing/Components/Pricing/PricingConfigurationPage';

const HomePage = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: 'ניהול חללי עבודה',
      description: 'ניהול מתקדם של חדרים ואזורי עבודה',
      path: '/managementWorkspace',
      gradient: 'from-blue-400 to-blue-600'
    },
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'ניהול לקוחות ולידים',
      description: 'מעקב מקצועי אחר לקוחות והזדמנויות',
      path: '/leadAndCustomer',
      gradient: 'from-green-400 to-green-600'
    },
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'ניהול כספים',
      description: 'מערכת חשבוניות ותשלומים מתקדמת',
      path: '/billing',
      gradient: 'from-purple-400 to-purple-600'
    },
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'דוחות ואנליטיקה',
      description: 'תובנות עסקיות וניתוח נתונים',
      path: '/reports',
      gradient: 'from-orange-400 to-orange-600'
    },
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0h6m-6 0l-2 9a2 2 0 002 2h8a2 2 0 002-2l-2-9m-6 0V7" />
        </svg>
      ),
      title: 'הזמנות וחדרי ישיבות',
      description: 'ניהול הזמנות ותיאום לוח זמנים',
      path: '/meetingRooms',
      gradient: 'from-pink-400 to-pink-600'
    },
    {
      icon: (
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      title: 'ניהול משתמשים',
      description: 'הגדרות מערכת וניהול הרשאות',
      path: '/users',
      gradient: 'from-indigo-400 to-indigo-600'
    }
  ];

  const stats = [
    { 
      label: 'חללי עבודה פעילים', 
      value: '24', 
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ), 
      color: 'bg-blue-500' 
    },
    { 
      label: 'לקוחות פעילים', 
      value: '156', 
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ), 
      color: 'bg-green-500' 
    },
    { 
      label: 'הזמנות השבוע', 
      value: '89', 
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0h6m-6 0l-2 9a2 2 0 002 2h8a2 2 0 002-2l-2-9m-6 0V7" />
        </svg>
      ), 
      color: 'bg-purple-500' 
    },
    { 
      label: 'הכנסות החודש', 
      value: '₪45,230', 
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ), 
      color: 'bg-orange-500' 
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-xl border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-center items-center py-8">
            <div className="flex items-center space-x-6 space-x-reverse">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-3xl font-bold text-white">ק</span>
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  קליקה
                </h1>
                <p className="text-gray-600 text-base font-medium">מערכת ניהול חללי עבודה משותפים מתקדמת</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="mb-12">
            <h2 className="text-6xl font-bold text-gray-900 mb-8 leading-tight">
              ברוכים הבאים ל
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent block mt-2">
                קליקה
              </span>
            </h2>
            <p className="text-2xl text-gray-600 mb-4 max-w-4xl mx-auto leading-relaxed">
              המערכת המתקדמת ביותר לניהול חללי עבודה משותפים
            </p>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              פתרון מקצועי, אלגנטי ויעיל לכל הצרכים העסקיים שלכם
            </p>
          </div>
          
          {/* Time and Date */}
          <div className="flex justify-center mb-12">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg px-8 py-4 border border-white/50">
              <div className="flex items-center space-x-6 space-x-reverse text-center">
                <div>
                  <p className="text-sm text-gray-500 font-medium">תאריך היום</p>
                  <p className="text-lg font-bold text-gray-900">{currentTime.toLocaleDateString('he-IL')}</p>
                </div>
                <div className="w-px h-8 bg-gray-300"></div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">שעה נוכחית</p>
                  <p className="text-lg font-bold text-gray-900">{currentTime.toLocaleTimeString('he-IL')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {stats.map((stat, index) => (
              <div key={index} className="group bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl p-8 transform hover:scale-110 hover:-translate-y-2 transition-all duration-500 border border-white/50">
                <div className="text-white mb-4 group-hover:scale-125 transition-transform duration-300">{stat.icon}</div>
                <div className={`w-16 h-1 ${stat.color} rounded-full mx-auto mb-6 group-hover:w-full transition-all duration-500`}></div>
                <h3 className="text-4xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">{stat.value}</h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center mb-6">
            <svg className="w-12 h-12 text-blue-600 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            <h3 className="text-5xl font-bold text-gray-900">תכונות המערכת</h3>
          </div>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              פתרונות מתקדמים ומקצועיים לניהול מושלם של העסק שלכם
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <div 
                key={index}
                onClick={() => navigate(feature.path)}
                className="group relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-10 hover:shadow-3xl transform hover:-translate-y-4 hover:scale-105 transition-all duration-500 cursor-pointer border border-white/60 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                <div className="relative z-10">
                  <div className="text-gray-600 mb-8 group-hover:scale-125 group-hover:text-blue-600 transition-all duration-500">
                    {feature.icon}
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-6 group-hover:text-blue-600 transition-colors duration-300">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed text-lg mb-8">
                    {feature.description}
                  </p>
                  <div className="flex items-center justify-center">
                    <div className={`px-6 py-3 bg-gradient-to-r ${feature.gradient} text-white rounded-full font-bold text-sm group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      היכנס למערכת ←
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <svg className="w-12 h-12 text-yellow-300 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <h3 className="text-5xl font-bold text-white">פעולות מהירות</h3>
          </div>
          <p className="text-xl text-blue-100 mb-12">גישה מהירה לפעולות הנפוצות ביותר</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <button 
              onClick={() => navigate('/meetingRooms')}
              className="group bg-white/90 backdrop-blur-sm text-blue-600 px-8 py-6 rounded-2xl font-bold hover:bg-white transform hover:scale-110 hover:-translate-y-2 transition-all duration-300 shadow-2xl border border-white/50"
            >
              <div className="mb-2 group-hover:scale-125 transition-transform duration-300">
                <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0h6m-6 0l-2 9a2 2 0 002 2h8a2 2 0 002-2l-2-9m-6 0V7" />
                </svg>
              </div>
              <div>הזמנת חדר</div>
            </button>
            <button 
              onClick={() => navigate('/leadAndCustomer')}
              className="group bg-white/90 backdrop-blur-sm text-green-600 px-8 py-6 rounded-2xl font-bold hover:bg-white transform hover:scale-110 hover:-translate-y-2 transition-all duration-300 shadow-2xl border border-white/50"
            >
              <div className="mb-2 group-hover:scale-125 transition-transform duration-300">
                <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>לקוח חדש</div>
            </button>
            <button 
              onClick={() => navigate('/billing')}
              className="group bg-white/90 backdrop-blur-sm text-purple-600 px-8 py-6 rounded-2xl font-bold hover:bg-white transform hover:scale-110 hover:-translate-y-2 transition-all duration-300 shadow-2xl border border-white/50"
            >
              <div className="mb-2 group-hover:scale-125 transition-transform duration-300">
                <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>חשבונית</div>
            </button>
            <button 
              onClick={() => navigate('/managementWorkspace')}
              className="group bg-white/90 backdrop-blur-sm text-orange-600 px-8 py-6 rounded-2xl font-bold hover:bg-white transform hover:scale-110 hover:-translate-y-2 transition-all duration-300 shadow-2xl border border-white/50"
            >
              <div className="mb-2 group-hover:scale-125 transition-transform duration-300">
                <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>ניהול חללים</div>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-black/20"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 via-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center mr-4 shadow-2xl">
              <span className="text-2xl font-bold">ק</span>
            </div>
            <div className="text-right">
              <h4 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">קליקה</h4>
              <p className="text-blue-200 text-sm">Excellence in Workspace Management</p>
            </div>
          </div>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mx-auto mb-6"></div>
          <p className="text-blue-100 mb-6 text-lg">המערכת המתקדמת והמקצועית ביותר לניהול חללי עבודה משותפים</p>
          <p className="text-blue-300 text-sm font-medium">
            © 2024 קליקה - פותח עם ❤️ לנשים יזמות • כל הזכויות שמורות
          </p>
        </div>
      </footer>
    </div>
  );
};

function App() {
  useEffect(() => {
    const lang = localStorage.getItem('language') || 'he';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
  }, []);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/health`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('API server not responding');
        }
        return response.json();
      })
      .catch((err) => {
        console.error('Error fetching API health:', err);
      });
  }, []);

  return (
    <AuthProvider>
      <VoiceCommand/>
      <Accesibility/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pricing" element={<PricingConfigurationPage />} />
      </Routes>
      <AuthenticationScreen />
    </AuthProvider>
  );
}

export default App;