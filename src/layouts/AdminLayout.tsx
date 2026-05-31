import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { BookOpen, Users, LayoutDashboard, ClipboardList, LogOut, Menu, X, Anchor, Waves } from 'lucide-react';
import { cn } from '../lib/utils';
import { useFlash } from '../components/FlashMessage';

const menuItems = [
  { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/admin/buku', icon: BookOpen, label: 'Manajemen Buku' },
  { path: '/admin/anggota', icon: Users, label: 'Manajemen Anggota' },
  { path: '/admin/peminjaman', icon: ClipboardList, label: 'Transaksi Pinjam' },
];

export default function AdminLayout() {
  const { currentUser, logout } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const { setFlash } = useFlash();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    logout();
    setFlash('Berhasil keluar dari sistem.', 'success');
    navigate('/login');
  };

  const currentMenu = menuItems.find(m => location.pathname.startsWith(m.path));
  const pageTitle = currentMenu?.label ?? 'Dashboard';

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#f0f8ff' }}>
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        'fixed inset-y-0 left-0 z-50 w-[260px] flex flex-col transition-transform duration-300 lg:static lg:translate-x-0 lg:flex-shrink-0',
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      )}
        style={{ background: 'linear-gradient(180deg, #0a3d62 0%, #0B5FA5 60%, #0096c7 100%)' }}
      >
        {/* Brand */}
        <div className="px-5 py-5 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(255,255,255,0.18)' }}>
              <Anchor className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-white leading-tight text-base" style={{ fontFamily: "'Playfair Display', serif" }}>Pustakara</h1>
              <p className="text-white/50 text-[10px] leading-none mt-0.5">Admin Panel</p>
            </div>
          </div>
          <button className="lg:hidden text-white/70 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium',
                  isActive
                    ? 'text-white shadow-md'
                    : 'text-white/65 hover:bg-white/10 hover:text-white'
                )}
                style={isActive ? { background: 'rgba(255,255,255,0.18)', borderLeft: '3px solid #caf0f8' } : {}}
              >
                <item.icon className="w-4.5 h-4.5 shrink-0" style={{ width: '18px', height: '18px' }} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* User + Logout */}
        <div className="p-4" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="flex items-center gap-3 mb-3 px-1">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0" style={{ background: 'rgba(255,255,255,0.2)' }}>
              {currentUser?.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-semibold truncate">{currentUser?.name}</p>
              <p className="text-white/50 text-[10px]">Administrator</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-4 py-2 text-white/65 hover:text-white hover:bg-white/10 rounded-xl transition-all text-sm"
          >
            <LogOut className="w-4 h-4" />
            Keluar
          </button>
        </div>

        {/* Wave decoration at bottom of sidebar */}
        <div className="px-5 pb-3 flex items-center justify-center gap-2 text-white/20">
          <Waves className="w-3 h-3" />
          <span className="text-[9px]">Samudra Nusantara</span>
          <Waves className="w-3 h-3" />
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Topbar */}
        <header className="h-16 px-4 md:px-6 flex items-center justify-between flex-shrink-0 sticky top-0 z-10 shadow-sm"
          style={{ background: 'white', borderBottom: '1px solid #e8f4fd' }}
        >
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(#0a3d62, #0096c7)' }} />
              <h2 className="text-lg font-semibold text-gray-800">{pageTitle}</h2>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-800 leading-none">{currentUser?.name}</p>
              <p className="text-xs text-gray-400 mt-0.5">Administrator</p>
            </div>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg, #0a3d62, #0096c7)' }}>
              {currentUser?.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 md:p-6 max-w-7xl mx-auto w-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
}