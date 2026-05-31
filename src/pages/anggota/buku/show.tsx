import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../../../store/useStore';
import { ArrowLeft, BookOpen, Tag, User, Building, Calendar, Hash, Layers } from 'lucide-react';
import { useFlash } from '../../../components/FlashMessage';

export default function AnggotaBukuDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { buku, kategori, currentUser, anggota, addPeminjaman, peminjaman } = useStore();
  const { setFlash } = useFlash();

  const b = buku.find(x => x.id === parseInt(id || '0'));
  const userAnggota = anggota.find(a => a.user_id === currentUser?.id);

  if (!b) {
    return (
      <div className="text-center py-16">
        <BookOpen className="w-12 h-12 mx-auto text-blue-200 mb-3" />
        <h2 className="text-xl font-bold text-gray-700 mb-2">Buku tidak ditemukan!</h2>
        <button onClick={() => navigate('/anggota/buku')} className="text-sm font-medium hover:underline" style={{ color: '#0B5FA5' }}>
          ← Kembali ke Pencarian
        </button>
      </div>
    );
  }

  const kat = kategori.find(k => k.id === b.kategori_id);
  const sudahMeminjam = userAnggota && peminjaman.some(
    p => p.anggota_id === userAnggota.id && p.buku_id === b.id && (p.status === 'aktif' || p.status === 'terlambat')
  );

  const handlePinjam = () => {
    if (!userAnggota) { setFlash('Data anggota Anda tidak ditemukan.', 'error'); return; }
    if (userAnggota.status !== 'aktif') { setFlash('Status keanggotaan Anda tidak aktif.', 'error'); return; }
    if (b.stok_tersedia <= 0) { setFlash('Mohon maaf, stok buku sedang kosong.', 'error'); return; }
    if (sudahMeminjam) { setFlash('Anda masih meminjam buku ini.', 'warning'); return; }

    const getTanggal = (date: Date) => date.toISOString().split('T')[0];
    const today = new Date();
    const jatuhTempo = new Date();
    jatuhTempo.setDate(today.getDate() + 7);

    addPeminjaman({
      anggota_id: userAnggota.id,
      buku_id: b.id,
      admin_id: 1,
      tanggal_pinjam: getTanggal(today),
      tanggal_jatuh_tempo: getTanggal(jatuhTempo),
      tanggal_kembali: null,
      status: 'aktif',
      catatan: '',
    });
    setFlash('Berhasil meminjam buku! Silakan ambil di perpustakaan.', 'success');
  };

  const infoItems = [
    { icon: User, label: 'Pengarang', value: b.pengarang },
    { icon: Building, label: 'Penerbit', value: b.penerbit || '-' },
    { icon: Calendar, label: 'Tahun Terbit', value: b.tahun_terbit || '-' },
    { icon: Hash, label: 'ISBN', value: b.isbn || '-' },
    { icon: Tag, label: 'Kategori', value: kat?.nama_kategori || '-' },
    { icon: Layers, label: 'Stok Tersedia', value: `${b.stok_tersedia} / ${b.stok_total}` },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Breadcrumb */}
      <button
        onClick={() => navigate('/anggota/buku')}
        className="flex items-center gap-1.5 text-sm font-medium transition-colors hover:opacity-80"
        style={{ color: '#0B5FA5' }}
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Cari Buku
      </button>

      {/* Card utama */}
      <div className="rounded-2xl overflow-hidden shadow-sm" style={{ background: 'white', border: '1px solid #dbeafe' }}>
        {/* Header gradient */}
        <div className="h-2 w-full" style={{ background: 'linear-gradient(90deg, #0a3d62, #0B5FA5, #0096c7, #48cae4)' }} />

        <div className="flex flex-col md:flex-row">
          {/* Cover */}
          <div className="w-full md:w-72 shrink-0 p-8 flex flex-col items-center justify-center" style={{ background: 'linear-gradient(160deg, #e8f4fd, #dbeafe)', borderRight: '1px solid #dbeafe' }}>
            <div className="w-full max-w-[160px] aspect-[2/3] rounded-xl overflow-hidden shadow-lg mb-5 flex items-center justify-center" style={{ background: 'white' }}>
              {b.cover_image ? (
                <img src={b.cover_image} alt={`Cover ${b.judul}`} className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center">
                  <BookOpen className="w-12 h-12 mb-1" style={{ color: '#93c5fd' }} />
                  <span className="text-xs text-blue-300">No Cover</span>
                </div>
              )}
            </div>

            <span className={`w-full text-center py-2 rounded-xl text-xs font-bold tracking-wide uppercase ${
              b.stok_tersedia > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
            }`}>
              {b.stok_tersedia > 0 ? '✓ TERSEDIA' : '✗ SEDANG DIPINJAM'}
            </span>
          </div>

          {/* Detail */}
          <div className="flex-1 p-7">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3" style={{ background: '#e8f4fd', color: '#0B5FA5' }}>
              {kat?.nama_kategori}
            </span>
            <h1 className="text-2xl font-bold text-gray-900 leading-tight mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
              {b.judul}
            </h1>
            <p className="text-gray-500 text-sm mb-6">{b.pengarang}</p>

            {/* Info grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
              {infoItems.map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-xl p-3" style={{ background: '#f0f8ff', border: '1px solid #dbeafe' }}>
                  <div className="flex items-center gap-1.5 mb-1">
                    <Icon className="w-3.5 h-3.5" style={{ color: '#0096c7' }} />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">{label}</span>
                  </div>
                  <p className="text-sm font-medium text-gray-800 truncate">{value}</p>
                </div>
              ))}
            </div>

            {/* Deskripsi */}
            <div className="mb-7">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Sinopsis</h3>
              <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                {b.deskripsi || 'Tidak ada deskripsi untuk buku ini.'}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => navigate('/anggota/buku')}
                className="px-5 py-2.5 rounded-xl text-sm font-medium transition-colors hover:bg-gray-100"
                style={{ border: '1px solid #dbeafe', color: '#374151' }}
              >
                ← Kembali
              </button>
              <button
                onClick={handlePinjam}
                disabled={b.stok_tersedia <= 0 || !!sudahMeminjam}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                style={{ background: b.stok_tersedia > 0 && !sudahMeminjam ? 'linear-gradient(135deg, #0a3d62, #0096c7)' : '#d1d5db' }}
              >
                {sudahMeminjam ? '📚 Sedang Dipinjam' : b.stok_tersedia <= 0 ? 'Stok Kosong' : '🌊 Pinjam Buku Ini'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}