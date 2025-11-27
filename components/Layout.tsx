import React, { useState } from 'react';
import { Home, PlusSquare, User, MessageCircle, MapPin, Bell } from 'lucide-react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'; // Actually using HashRouter but hooks are same
import { useCity } from '../context/CityContext';

interface LayoutProps {
  children: React.ReactNode;
  onOpenAI: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, onOpenAI }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { city, setCity } = useCity();
  const [showCityMenu, setShowCityMenu] = useState(false);

  const isActivePath = (path: string) => location.pathname === path;
  
  // Tab logic for Home page
  const currentTab = searchParams.get('tab') || 'discovery';
  const isHome = location.pathname === '/';
  
  const isTabActive = (tabName: string) => {
    return isHome && currentTab === tabName;
  };

  const handleTabClick = (tabName: string) => {
    navigate(`/?tab=${tabName}`);
  };

  const MOCK_CITIES_LIST = ['上海', '北京', '深圳', '广州', '杭州', '成都'];

  return (
    <div className="flex flex-col h-screen bg-zinc-50 overflow-hidden">
      {/* Top Bar - Mobile & Desktop */}
      <header className="h-14 bg-white border-b flex items-center justify-between px-4 shrink-0 z-20">
        <div className="flex items-center gap-4">
          <div 
            className="flex items-center gap-1 text-sm font-bold cursor-pointer hover:opacity-70 transition-opacity"
            onClick={() => setShowCityMenu(!showCityMenu)}
          >
            <MapPin size={16} className="text-black" />
            <span className="text-black">{city}</span>
          </div>
          
          {/* City Dropdown */}
          {showCityMenu && (
            <div className="absolute top-12 left-4 bg-white shadow-xl rounded-lg border border-gray-100 p-3 z-50 animate-in fade-in zoom-in-95 duration-200">
               <div className="text-xs text-gray-400 mb-2 px-1">切换城市</div>
               <div className="grid grid-cols-3 gap-2 w-56">
                 {MOCK_CITIES_LIST.map(c => (
                   <button 
                    key={c}
                    onClick={() => { setCity(c); setShowCityMenu(false); }}
                    className={`text-sm py-2 px-2 rounded-md transition-colors ${
                      city === c 
                        ? 'bg-primary text-gray-900 font-bold shadow-sm' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                   >
                     {c}
                   </button>
                 ))}
               </div>
            </div>
          )}
        </div>

        {/* Tab Switcher (Feed type) */}
        <div className="flex gap-6 font-bold text-gray-400">
           <span 
             onClick={() => handleTabClick('discovery')} 
             className={`cursor-pointer pb-3 mt-3 transition-colors ${isTabActive('discovery') ? 'text-black border-b-2 border-primary' : 'hover:text-gray-600'}`}
           >
             发现
           </span>
           <span 
             onClick={() => handleTabClick('nearby')} 
             className={`cursor-pointer pb-3 mt-3 transition-colors ${isTabActive('nearby') ? 'text-black border-b-2 border-primary' : 'hover:text-gray-600'}`}
           >
             同城
           </span>
           <span 
             onClick={() => handleTabClick('following')} 
             className={`cursor-pointer pb-3 mt-3 transition-colors ${isTabActive('following') ? 'text-black border-b-2 border-primary' : 'hover:text-gray-600'}`}
           >
             关注
           </span>
        </div>

        <div className="flex items-center gap-3">
           <button onClick={() => navigate('/messages')} className="relative text-gray-600 hover:text-black">
             <Bell size={20} />
             {/* Mock notification dot */}
             <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
           </button>
        </div> 
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-16 relative w-full md:pl-16 lg:pl-64 transition-all duration-300">
        <div className="max-w-7xl mx-auto w-full h-full">
            {children}
        </div>
      </main>

      {/* Floating AI Button */}
      <button 
        onClick={onOpenAI}
        className="fixed right-4 bottom-20 md:right-8 md:bottom-8 bg-white p-3 rounded-full shadow-lg border border-primary z-30 group hover:scale-110 transition-transform"
      >
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
        <img src="https://api.iconify.design/fluent-emoji:robot.svg" alt="AI" className="w-8 h-8" />
        <span className="absolute right-12 top-2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          呼叫小搭
        </span>
      </button>

      {/* Bottom Navigation (Mobile First) */}
      <nav className="h-14 bg-white border-t fixed bottom-0 w-full flex items-center justify-around z-20 md:hidden">
        <button onClick={() => navigate('/')} className={`flex flex-col items-center gap-1 ${isActivePath('/') ? 'text-black' : 'text-gray-400'}`}>
          <Home size={24} strokeWidth={isActivePath('/') ? 2.5 : 2} />
          <span className="text-[10px]">首页</span>
        </button>
        
        <button onClick={() => navigate('/create')} className="bg-primary p-2 rounded-xl -mt-6 shadow-lg border-4 border-zinc-50 text-black">
          <PlusSquare size={28} />
        </button>

        <button onClick={() => navigate('/messages')} className={`flex flex-col items-center gap-1 ${isActivePath('/messages') ? 'text-black' : 'text-gray-400'}`}>
          <MessageCircle size={24} strokeWidth={isActivePath('/messages') ? 2.5 : 2} />
          <span className="text-[10px]">消息</span>
        </button>
        
        <button onClick={() => navigate('/profile')} className={`flex flex-col items-center gap-1 ${isActivePath('/profile') ? 'text-black' : 'text-gray-400'}`}>
          <User size={24} strokeWidth={isActivePath('/profile') ? 2.5 : 2} />
          <span className="text-[10px]">我的</span>
        </button>
      </nav>

      {/* Desktop Sidebar (Only visible on md+) */}
      <nav className="hidden md:flex fixed left-0 top-14 h-[calc(100vh-3.5rem)] w-16 lg:w-64 border-r bg-white flex-col py-6 items-center lg:items-start lg:px-4 gap-4 z-10">
        <button 
          onClick={() => navigate('/')} 
          className={`flex items-center gap-4 text-lg font-medium w-full p-3 rounded-full transition-all duration-200 ${
            isActivePath('/') ? 'bg-yellow-50 text-black font-bold' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <Home size={24} className={isActivePath('/') ? 'text-black' : 'text-gray-500'} />
          <span className="hidden lg:inline">发现</span>
        </button>
        
        <button 
          onClick={() => navigate('/create')} 
          className={`flex items-center gap-4 text-lg font-medium w-full p-3 rounded-full transition-all duration-200 ${
            isActivePath('/create') ? 'bg-yellow-50 text-black font-bold' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <PlusSquare size={24} className={isActivePath('/create') ? 'text-black' : 'text-gray-500'} />
          <span className="hidden lg:inline">发布</span>
        </button>
        
        <button 
          onClick={() => navigate('/profile')} 
          className={`flex items-center gap-4 text-lg font-medium w-full p-3 rounded-full transition-all duration-200 ${
            isActivePath('/profile') ? 'bg-yellow-50 text-black font-bold' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
          <User size={24} className={isActivePath('/profile') ? 'text-black' : 'text-gray-500'} />
          <span className="hidden lg:inline">我的</span>
        </button>
        
        <button 
          onClick={() => navigate('/messages')} 
          className={`flex items-center gap-4 text-lg font-medium w-full p-3 rounded-full transition-all duration-200 mt-auto mb-20 ${
            isActivePath('/messages') ? 'bg-yellow-50 text-black font-bold' : 'text-gray-500 hover:bg-gray-50'
          }`}
        >
           <MessageCircle size={24} className={isActivePath('/messages') ? 'text-black' : 'text-gray-500'} />
           <span className="hidden lg:inline">消息</span>
        </button>
      </nav>

    </div>
  );
};

export default Layout;