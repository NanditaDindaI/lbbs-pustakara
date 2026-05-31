import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../../store/useStore';
import { Search, BookOpen, Waves } from 'lucide-react';
import { cn } from '../../../lib/utils';

export default function AnggotaBukuList() {
  const { buku, kategori } = useStore();
  const [search, setSearch] = useState('');
  const [activeKategori, setActiveKategori] = useState<number | null>(null);

  const filteredBuku = buku.filter(b => {
    const matchSearch =
      b.judul.toLowerCase().includes(search.toLowerCase()) ||
      b.pengarang.toLowerCase().includes(search.toLowerCase());
    const matchKategori = activeKategori ? b.kategori_id === activeKategori : true;
    return matchSearch && matchKategori;
  });

  const getKategoriName = (id: number) => kategori.find(k => k.id === id)?.nama_kategori || '';

  return (
    <div className="space-y-6">
      {/* Hero Search */}
      <div className="relative rounded-2xl overflow-hidden text-center" style={{ background: 'linear-gradient(160deg, #0a3d62 0%, #0B5FA5 55%, #0096c7 100%)' }}>
        {/* Bubble decorations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[
            { size: 70, top: '10%', left: '3%' },
            { size: 40, top: '50%', left: '8%' },
            { size: 90, top: '5%', right: '5%' },
            { size: 30, bottom: '15%', right: '10%' },
          ].map((b, i) => (
            <div key={i} className="absolute rounded-full" style={{
              width: b.size, height: b.size,
              top: b.top, left: (b as any).left, right: (b as any).right, bottom: (b as any).bottom,
              background: 'rgba(144,224,239,0.1)',
              border: '1px solid rgba(144,224,239,0.15)',
            }} />
          ))}
        </div>

        <div className="relative z-10 py-10 px-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Waves className="w-5 h-5 text-white/60" />
            <span className="text-white/60 text-xs font-medium tracking-widest uppercase">Koleksi Pustakara</span>
            <Waves className="w-5 h-5 text-white/60" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Jelajahi Koleksi Kami
          </h1>
          <p className="text-white/70 text-sm mb-7">
            Temukan ribuan buku referensi untuk mendukung studimu.
          </p>

          <div className="max-w-2xl mx-auto flex gap-0 rounded-xl overflow-hidden shadow-xl" style={{ background: 'white' }}>
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Cari judul, pengarang, atau kategori..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 border-none outline-none text-sm text-gray-800 bg-transparent"
              />
            </div>
            <button
              className="hidden sm:block px-6 py-3.5 text-white text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #0a3d62, #0096c7)' }}
            >
              Cari
            </button>
          </div>
        </div>

        {/* Wave bottom */}
        <div className="h-6 relative" style={{ marginBottom: '-2px' }}>
          <svg viewBox="0 0 1440 24" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" preserveAspectRatio="none">
            <path fill="#f0f8ff" d="M0,12 C360,0 1080,24 1440,12 L1440,24 L0,24 Z"/>
          </svg>
        </div>
      </div>

      {/* Filter Kategori */}
      <div className="flex flex-wrap gap-2 pt-1">
        <button
          onClick={() => setActiveKategori(null)}
          className={cn(
            'px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200',
            activeKategori === null
              ? 'text-white shadow-md'
              : 'bg-white border border-blue-100 text-gray-600 hover:border-blue-300'
          )}
          style={activeKategori === null ? { background: 'linear-gradient(135deg, #0a3d62, #0096c7)' } : {}}
        >
          Semua
        </button>
        {kategori.map(k => (
          <button
            key={k.id}
            onClick={() => setActiveKategori(k.id)}
            className={cn(
              'px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200',
              activeKategori === k.id
                ? 'text-white shadow-md'
                : 'bg-white border border-blue-100 text-gray-600 hover:border-blue-300'
            )}
            style={activeKategori === k.id ? { background: 'linear-gradient(135deg, #0a3d62, #0096c7)' } : {}}
          >
            {k.nama_kategori}
          </button>
        ))}
      </div>

      <p className="text-sm text-gray-400">
        Menampilkan <span className="font-semibold text-gray-600">{filteredBuku.length}</span> dari {buku.length} buku
      </p>

      {/* Grid Buku */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {filteredBuku.map(b => (
          <Link
            to={`/anggota/buku/${b.id}`}
            key={b.id}
            className="group flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
            style={{ background: 'white', border: '1px solid #dbeafe', boxShadow: '0 2px 10px rgba(11,95,165,0.07)' }}
          >
            {/* Cover */}
            <div className="h-44 flex items-center justify-center shrink-0 overflow-hidden relative"
              style={{ background: 'linear-gradient(135deg, #e8f4fd, #dbeafe)' }}
            >
              {b.cover_image ? (
                <img
                  src={b.cover_image}
                  alt={`Cover ${b.judul}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="flex flex-col items-center text-center px-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-2" style={{ background: 'rgba(11,95,165,0.12)' }}>
                    <BookOpen className="w-7 h-7" style={{ color: '#0B5FA5' }} />
                  </div>
                  <span className="text-xs text-blue-400 font-medium">No Cover</span>
                </div>
              )}
              {/* Stok badge */}
              <div className={cn(
                'absolute top-2.5 right-2.5 text-[10px] font-bold px-2 py-0.5 rounded-full',
                b.stok_tersedia > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
              )}>
                {b.stok_tersedia > 0 ? '✓ Tersedia' : '✗ Kosong'}
              </div>
            </div>

            {/* Info */}
            <div className="p-4 flex flex-col flex-1">
              <span className="text-[10px] font-bold tracking-wider uppercase mb-1.5" style={{ color: '#0096c7' }}>
                {getKategoriName(b.kategori_id)}
              </span>
              <h3 className="font-bold text-gray-900 text-sm leading-snug line-clamp-2 min-h-[36px] mb-1 group-hover:underline underline-offset-2 transition-all" style={{ color: '#1a2a3a' }}>
                {b.judul}
              </h3>
              <p className="text-xs text-gray-500 mb-4">{b.pengarang}</p>

              <div className="mt-auto">
                <div className="w-full py-2 rounded-xl text-center text-xs font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, #0B5FA5, #0096c7)' }}
                >
                  Lihat Detail →
                </div>
              </div>
            </div>
          </Link>
        ))}

        {filteredBuku.length === 0 && (
          <div className="col-span-full py-16 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: '#dbeafe' }}>
              <BookOpen className="w-8 h-8" style={{ color: '#0B5FA5' }} />
            </div>
            <p className="text-gray-500 text-sm">Tidak ada buku yang sesuai dengan pencarian.</p>
          </div>
        )}
      </div>
    </div>
  );
}