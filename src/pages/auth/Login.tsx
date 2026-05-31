import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { useFlash } from '../../components/FlashMessage';
import { Mail, Lock, Eye, EyeOff, Waves, Fish, Anchor } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useStore();
  const { setFlash } = useFlash();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setFlash('Email dan password wajib diisi.', 'error');
      return;
    }
    const user = login(email, password);
    if (user) {
      setFlash('Login berhasil. Selamat datang!', 'success');
      if (user.role === 'admin') navigate('/admin/dashboard');
      else navigate('/anggota/buku');
    } else {
      setFlash('Email atau password salah.', 'error');
    }
  };

  return (
    <div className="min-h-screen flex overflow-hidden" style={{ background: 'linear-gradient(160deg, #0a3d62 0%, #0B5FA5 55%, #0096c7 100%)' }}>
      {/* Decorative bubbles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[
          { size: 80, top: '10%', left: '5%', delay: '0s' },
          { size: 40, top: '25%', left: '12%', delay: '1.5s' },
          { size: 120, top: '5%', right: '8%', delay: '0.8s' },
          { size: 30, top: '60%', left: '3%', delay: '2s' },
          { size: 60, bottom: '15%', right: '5%', delay: '1.2s' },
          { size: 25, top: '70%', right: '15%', delay: '0.4s' },
        ].map((b, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-white/10"
            style={{
              width: b.size, height: b.size,
              top: b.top, left: b.left, right: (b as any).right, bottom: (b as any).bottom,
              background: 'rgba(144,224,239,0.08)',
              animationDelay: b.delay,
            }}
          />
        ))}
      </div>

      {/* Left Panel — Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col items-center justify-center relative px-12 text-white">
        <div className="text-center max-w-md">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}>
              <Anchor className="w-8 h-8 text-white" />
            </div>
          </div>

          <h1 className="text-5xl font-bold mb-3 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            Pustakara
          </h1>
          <p className="text-lg font-medium text-white/80 mb-2">
            Pusat Pengelolaan dan Peminjaman Karya
          </p>
          <div className="w-16 h-0.5 mx-auto mb-6" style={{ background: 'rgba(144,224,239,0.6)' }} />
          <p className="text-white/60 text-sm leading-relaxed">
            Sebuah pelabuhan pengetahuan untuk menemukan, mengelola, dan meminjam karya dengan mudah.
          </p>

          {/* Deco icons */}
          <div className="flex items-center justify-center gap-8 mt-10 text-white/30">
            <Waves className="w-6 h-6" />
            <Fish className="w-6 h-6" />
            <Waves className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-[420px]">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.15)' }}>
                <Anchor className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Pustakara</h1>
            </div>
            <p className="text-white/70 text-xs">Pusat Pengelolaan dan Peminjaman Karya</p>
          </div>

          <div className="rounded-2xl p-8 shadow-2xl" style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(20px)' }}>
            <div className="mb-7">
              <h2 className="text-2xl font-bold text-gray-800 mb-1">Selamat Datang</h2>
              <p className="text-gray-500 text-sm">Masuk untuk melanjutkan ke Pustakara</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:outline-none transition-all bg-gray-50 text-gray-900 text-sm"
                    style={{ '--tw-ring-color': '#0B5FA5' } as React.CSSProperties}
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:outline-none transition-all bg-gray-50 text-gray-900 text-sm"
                    style={{ '--tw-ring-color': '#0B5FA5' } as React.CSSProperties}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full text-white font-semibold py-3 rounded-xl transition-all duration-200 hover:opacity-90 active:scale-[0.98] shadow-md mt-2 text-sm tracking-wide"
                style={{ background: 'linear-gradient(135deg, #0a3d62, #0B5FA5)' }}
              >
                Masuk ke Pustakara
              </button>
            </form>

            <p className="text-center text-xs text-gray-400 mt-6">
              🌊 Pustakara-Perpustakaan Digital Indonesia
            </p>
          </div>
        </div>
      </div>

      {/* Wave at bottom */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path fill="rgba(144,224,239,0.15)" d="M0,40 C360,10 1080,60 1440,35 L1440,60 L0,60 Z"/>
          <path fill="rgba(144,224,239,0.08)" d="M0,50 C480,20 960,60 1440,45 L1440,60 L0,60 Z"/>
        </svg>
      </div>
    </div>
  );
}