import React, { useState, useRef, useEffect } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { BookOpen, History, LogOut, ChevronDown, Anchor, Waves } from 'lucide-react';
import { cn } from '../lib/utils';
import { useFlash } from '../components/FlashMessage';

export default function AnggotaLayout() {
  const { currentUser, logout } = useStore();
  const navigate = useNavigate();
  const { setFlash } = useFlash();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleLogout = async () => {
    logout();
    setFlash('Berhasil keluar dari sistem.', 'success');
    navigate('/login');
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#f0f8ff' }}>
      {/* Navbar */}
      <nav className="sticky top-0 z-30 shadow-md" style={{ background: 'linear-gradient(135deg, #0a3d62 0%, #0B5FA5 100%)' }}>
        {/* Garis aksen bawah */}
        <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg, #48cae4, #caf0f8, #48cae4)' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Brand + Nav Links */}
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.15)' }}>
                  <Anchor className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-lg text-white hidden sm:block" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Pustakara
                </span>
              </div>

              <div className="hidden sm:flex items-center gap-1">
                <NavLink
                  to="/anggota/buku"
                  className={({ isActive }) => cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  )}
                >
                  <BookOpen className="w-4 h-4" />
                  Cari Buku
                </NavLink>
                <NavLink
                  to="/anggota/riwayat"
                  className={({ isActive }) => cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  )}
                >
                  <History className="w-4 h-4" />
                  Riwayat Pinjam
                </NavLink>
              </div>
            </div>

            {/* User dropdown */}
            <div className="flex items-center" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl transition-all duration-200 hover:bg-white/10"
              >
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: 'rgba(255,255,255,0.2)' }}>
                  {currentUser?.name.charAt(0).toUpperCase()}
                </div>
                <span className="hidden sm:block text-sm font-medium text-white/90">{currentUser?.name}</span>
                <ChevronDown className={cn('w-4 h-4 text-white/70 transition-transform duration-200', dropdownOpen && 'rotate-180')} />
              </button>

              {dropdownOpen && (
                <div className="absolute right-4 top-16 mt-1 w-48 rounded-xl shadow-xl py-1 z-50 border border-white/10 overflow-hidden" style={{ background: 'white' }}>
                  <div className="px-4 py-2.5 border-b border-gray-100">
                    <p className="text-xs font-semibold text-gray-800 truncate">{currentUser?.name}</p>
                    <p className="text-xs text-gray-400">Anggota</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Keluar
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile bottom nav */}
        <div className="sm:hidden border-t border-white/10">
          <div className="flex justify-around py-1">
            <NavLink
              to="/anggota/buku"
              className={({ isActive }) => cn(
                'flex flex-col items-center p-2 text-xs font-medium transition-colors',
                isActive ? 'text-white' : 'text-white/60'
              )}
            >
              <BookOpen className="w-5 h-5 mb-0.5" />
              Buku
            </NavLink>
            <NavLink
              to="/anggota/riwayat"
              className={({ isActive }) => cn(
                'flex flex-col items-center p-2 text-xs font-medium transition-colors',
                isActive ? 'text-white' : 'text-white/60'
              )}
            >
              <History className="w-5 h-5 mb-0.5" />
              Riwayat
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Wave decoration */}
      <div className="h-6 overflow-hidden -mt-1 pointer-events-none">
        <svg viewBox="0 0 1440 24" xmlns="http://www.w3.org/2000/svg" className="w-full" style={{ marginTop: '-2px' }}>
          <path fill="#0B5FA5" d="M0,12 C360,0 1080,24 1440,12 L1440,0 L0,0 Z" opacity="0.3"/>
        </svg>
      </div>

      {/* Main Content */}
      <main className="flex-1 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-xs text-gray-400 border-t border-blue-100 flex items-center justify-center gap-2">
        <Waves className="w-3 h-3" />
        Pustakara — Pusat Pengelolaan dan Peminjaman Karya
        <Waves className="w-3 h-3" />
      </footer>
    </div>
  );
}