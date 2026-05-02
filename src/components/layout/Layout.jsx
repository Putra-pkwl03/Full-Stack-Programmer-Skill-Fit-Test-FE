import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Home, CreditCard, 
  FileText, Settings, Wallet, Search, Bell, Menu, X, ChevronDown 
} from 'lucide-react';
import { clsx } from 'clsx';

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Penghuni', path: '/residents', icon: Users }, 
    { name: 'Rumah', path: '/houses', icon: Home },
    { name: 'Pembayaran', path: '/payments', icon:  Wallet },
    { name: 'Pengeluaran', path: '/Expanses', icon: CreditCard },
    { name: 'Reports', path: '/reports', icon: FileText }, 
  ];

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // Bagian ini adalah profile admin di bawah sidebar
  const AdminProfile = () => (
    <div className="flex items-center gap-4 pt-6 border-t border-slate-700/50">
      <img 
        src="https://randomuser.me/api/portraits/men/32.jpg" 
        alt="Admin Portrait" 
        className="w-12 h-12 rounded-full border-2 border-blue-400 object-cover"
      />
      <div>
        <h4 className="font-semibold text-white">Alex Sterling</h4>
        <p className="text-sm text-slate-400">Putra Admin</p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 w-full overflow-x-hidden">
      {/* Sidebar Desktop */}
      <aside className="w-64 bg-slate-800 text-white p-7 hidden lg:flex flex-col fixed h-full z-40">
        <div className="mb-10">
             <p className="text-3xl font-bold text-white">SmartRT</p>
          <p className="text-sm text-slate-400 -mt-1">Admin Perumahan</p>
        </div>
        
        <nav className="space-y-3 flex-grow">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={clsx(
                "flex items-center space-x-4 p-3.5 rounded-xl transition-all duration-200",
                location.pathname === item.path 
                  ? "bg-slate-800/80 text-white shadow-inner" 
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              )}
            >
              <item.icon size={22} className={location.pathname === item.path ? "text-blue-400" : ""} />
              <span className="font-medium text-[18px]">{item.name}</span>
            </Link>
          ))}
        </nav>

        <AdminProfile />
      </aside>

      {/* Sidebar Mobile (Overlay) */}
      <div className={clsx(
        "fixed inset-0 z-50 bg-slate-900 text-white p-6 transition-transform duration-300 lg:hidden",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
      
        <div className="flex justify-between items-center mb-10">
           <div>
              <h2 className="text-xl font-bold text-white">SmartRT</h2>
              <p className="text-xs text-slate-400 -mt-1">Admin Perumahan</p>
            </div>
          <button onClick={toggleMenu} className="p-2 hover:bg-slate-800 rounded-lg">
            <X size={24} />
          </button>
        </div>
        <nav className="space-y-3">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={clsx(
                "flex items-center space-x-4 p-4 rounded-xl",
                location.pathname === item.path ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-800"
              )}
            >
              <item.icon size={22} />
              <span className="text-lg font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>
         <div className="absolute bottom-6 left-6 right-6">
            <AdminProfile />
         </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-64 flex flex-col min-w-0">
        
        {/* Header (Top Bar) */}
        <header className="sticky top-0 z-30 flex justify-between items-center bg-white/95 backdrop-blur-sm px-6 py-4 lg:px-10 lg:py-5 border-b border-slate-200">
          <div className="flex items-center gap-5 flex-1">
            <button onClick={toggleMenu} className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
              <Menu size={24} />
            </button>
            
            {/* Search Input */}
            <div className="relative w-full max-w-xl">
              <p className="lg:text-[18px] text-[12px] font-black text-slate-400 uppercase tracking-widest mb-1">
                Pusat layanan warga
              </p>
            </div>
          </div>

          {/* Right Header Section */}
          <div className="flex items-center gap-6 pl-6 border-l border-gray-100 lg:border-none">
            <button className="p-3 bg-gray-50 text-gray-500 hover:bg-gray-100 rounded-2xl relative transition">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="flex items-center gap-3 cursor-pointer p-2 hover:bg-gray-50 rounded-full transition">
              <img 
                src="https://randomuser.me/api/portraits/men/32.jpg" 
                alt="Admin" 
                className="w-11 h-11 rounded-full border-2 border-gray-100 object-cover"
              />
              <span className="hidden md:block font-medium text-sm text-gray-700">Alex</span>
              <ChevronDown className="text-gray-400" size={18} />
            </div>
          </div>
        </header>

        <main className="p-6 lg:p-10 flex-grow -mt-4">
          
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;