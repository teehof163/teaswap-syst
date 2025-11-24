import React from 'react';
import { NavLink } from 'react-router-dom';
import { Store, Coffee, Repeat, User as UserIcon, LogOut } from 'lucide-react';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
  notificationCount: number;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, notificationCount }) => {
  return (
    <div className="min-h-screen bg-stone-50 flex flex-col pb-20 md:pb-0">
      {/* Desktop Top Bar */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">T</div>
            <h1 className="text-xl font-bold text-emerald-900 tracking-tight">TeaSwap</h1>
          </div>
          
          {user && (
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 text-sm text-stone-600">
                <img src={user.avatarUrl} alt={user.name} className="w-8 h-8 rounded-full border border-stone-200" />
                <span>{user.name}</span>
              </div>
              <button onClick={onLogout} className="p-2 text-stone-400 hover:text-stone-600">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full p-4 md:p-6">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 pb-safe md:pb-0 md:relative md:border-none md:bg-transparent z-40">
        <div className="md:hidden flex justify-around items-center h-16">
          <NavLink to="/" className={({ isActive }) => `flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-emerald-600' : 'text-stone-400'}`}>
            <Store className="w-6 h-6" />
            <span className="text-[10px] font-medium">茶樣市集</span>
          </NavLink>
          
          <NavLink to="/my-teas" className={({ isActive }) => `flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-emerald-600' : 'text-stone-400'}`}>
            <Coffee className="w-6 h-6" />
            <span className="text-[10px] font-medium">我的茶單</span>
          </NavLink>

          <NavLink to="/requests" className={({ isActive }) => `relative flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-emerald-600' : 'text-stone-400'}`}>
            <div className="relative">
              <Repeat className="w-6 h-6" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[10px] flex items-center justify-center border border-white">
                  {notificationCount}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium">交換申請</span>
          </NavLink>
        </div>
        
        {/* Desktop Nav (Inline in Header usually, but keeping simple here) */}
        <div className="hidden md:block fixed top-0 left-0 right-0 pointer-events-none">
           <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-center pointer-events-auto">
             <div className="flex space-x-8">
               <NavLink to="/" className={({ isActive }) => `flex items-center gap-2 font-medium ${isActive ? 'text-emerald-600' : 'text-stone-500 hover:text-emerald-600'}`}>
                  <Store className="w-4 h-4" /> 市集
               </NavLink>
               <NavLink to="/my-teas" className={({ isActive }) => `flex items-center gap-2 font-medium ${isActive ? 'text-emerald-600' : 'text-stone-500 hover:text-emerald-600'}`}>
                  <Coffee className="w-4 h-4" /> 我的茶單
               </NavLink>
               <NavLink to="/requests" className={({ isActive }) => `flex items-center gap-2 font-medium ${isActive ? 'text-emerald-600' : 'text-stone-500 hover:text-emerald-600'}`}>
                  <Repeat className="w-4 h-4" /> 交換申請
                  {notificationCount > 0 && (
                    <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">{notificationCount}</span>
                  )}
               </NavLink>
             </div>
           </div>
        </div>
      </nav>
    </div>
  );
};

export default Layout;