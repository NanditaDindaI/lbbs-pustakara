import React, { useState } from 'react';
import { useStore } from '../../../store/useStore';
import { BookOpen, AlertCircle, CheckCircle2, Info, FileDown, Waves } from 'lucide-react';
import { formatDate } from '../../../lib/utils';
import { cn } from '../../../lib/utils';
import { useFlash } from '../../../components/FlashMessage';

export default function AnggotaRiwayat() {
  const { currentUser, anggota, peminjaman, buku } = useStore();
  const { setFlash } = useFlash();
  const [filterSt, setFilterSt] = useState<'semua' | 'aktif' | 'terlambat' | 'dikembalikan'>('semua');

  const me = anggota.find(a => a.user_id === currentUser?.id);

  if (!me) {
    return <div className="p-8 text-center text-gray-500">Profil Anggota tidak ditemukan. Hubungi Admin.</div>;
  }

  const myHistory = peminjaman
    .filter(p => p.anggota_id === me.id)
    .sort((a, b) => new Date(b.tanggal_pinjam).getTime() - new Date(a.tanggal_pinjam).getTime());

  const dipinjam = myHistory.filter(p => p.status === 'aktif').length;
  const terlambat = myHistory.filter(p => p.status === 'terlambat').length;
  const total = myHistory.length;

  const filteredHistory = myHistory.filter(p => filterSt === 'semua' ? true : p.status === filterSt);

  const getDayDifference = (start: string, end: string) => {
    const s = new Date(start); const e = new Date(end);
    s.setHours(0,0,0,0); e.setHours(0,0,0,0);
    return Math.ceil((e.getTime() - s.getTime()) / (1000 * 3600 * 24));
  };

  const getKeterangan = (p: typeof peminjaman[0]) => {
    if (p.status === 'dikembalikan') return <span className="text-gray-400">—</span>;
    const today = new Date().toISOString().split('T')[0];
    const diff = getDayDifference(today, p.tanggal_jatuh_tempo);
    if (p.status === 'terlambat' || diff < 0)
      return <span className="text-red-500 font-bold">Terlambat {Math.abs(diff)} hari</span>;
    if (diff === 0)
      return <span className="font-bold text-yellow-600">Hari ini!</span>;
    return <span className="text-green-600">{diff} hari lagi</span>;
  };

  const handleExport = () => {
    setFlash('Mengekspor riwayat peminjaman...', 'success');
    setTimeout(() => setFlash('Riwayat PDF berhasil diunduh.', 'success'), 1500);
  };

  const tabs = ['semua', 'aktif', 'terlambat', 'dikembalikan'] as const;

  return (
    <div className="space-y-6 pb-20 sm:pb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Waves className="w-4 h-4" style={{ color: '#0096c7' }} />
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#0096c7' }}>Pustakara</span>
          </div>
          <h2 className="text-xl font-bold text-gray-800">Riwayat Peminjaman</h2>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all hover:opacity-90"
          style={{ background: 'white', border: '1px solid #dbeafe', color: '#374151', boxShadow: '0 1px 4px rgba(11,95,165,0.08)' }}
        >
          <FileDown className="w-4 h-4" />
          Eksport Riwayat
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: 'white', border: '1px solid #dbeafe', boxShadow: '0 2px 8px rgba(11,95,165,0.07)' }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#e8f4fd' }}>
            <BookOpen className="w-6 h-6" style={{ color: '#0B5FA5' }} />
          </div>
          <div>
            <p className="text-2xl font-bold" style={{ color: '#0B5FA5' }}>{dipinjam}</p>
            <p className="text-xs text-gray-500 font-medium">Sedang Dipinjam</p>
          </div>
        </div>
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: 'white', border: '1px solid #fee2e2', boxShadow: '0 2px 8px rgba(11,95,165,0.07)' }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#fee2e2' }}>
            <AlertCircle className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <p className="text-2xl font-bold text-red-500">{terlambat}</p>
            <p className="text-xs text-gray-500 font-medium">Terlambat</p>
          </div>
        </div>
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: 'white', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(11,95,165,0.07)' }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#f3f4f6' }}>
            <CheckCircle2 className="w-6 h-6 text-gray-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-700">{total}</p>
            <p className="text-xs text-gray-500 font-medium">Total Riwayat</p>
          </div>
        </div>
      </div>

      {/* Table card */}
      <div className="rounded-2xl overflow-hidden shadow-sm" style={{ background: 'white', border: '1px solid #dbeafe' }}>
        {/* Accent top */}
        <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #0a3d62, #0B5FA5, #0096c7, #48cae4)' }} />

        {/* Tabs */}
        <div className="flex border-b overflow-x-auto no-scrollbar" style={{ borderColor: '#dbeafe' }}>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setFilterSt(tab)}
              className={cn(
                'px-5 py-3.5 text-sm font-medium transition-all border-b-2 capitalize whitespace-nowrap',
                filterSt === tab
                  ? 'border-b-2 text-white'
                  : 'border-transparent text-gray-500 hover:bg-blue-50'
              )}
              style={filterSt === tab ? { borderBottomColor: '#0096c7', color: '#0B5FA5', background: '#e8f4fd' } : {}}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead style={{ background: '#f0f8ff', borderBottom: '1px solid #dbeafe' }}>
              <tr>
                {['No', 'Judul Buku', 'Tgl Pinjam', 'Jatuh Tempo', 'Tgl Kembali', 'Status', 'Keterangan'].map(h => (
                  <th key={h} className="px-5 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: '#0B5FA5' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: '#e8f4fd' }}>
              {filteredHistory.map((p, index) => {
                const bk = buku.find(bk => bk.id === p.buku_id);
                return (
                  <tr key={p.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-5 py-4 text-gray-400 text-xs">{index + 1}</td>
                    <td className="px-5 py-4 font-semibold text-gray-900 max-w-[180px] truncate">{bk?.judul || 'Buku Dihapus'}</td>
                    <td className="px-5 py-4 text-gray-600 text-xs">{formatDate(p.tanggal_pinjam)}</td>
                    <td className="px-5 py-4 text-gray-700 font-semibold text-xs">{formatDate(p.tanggal_jatuh_tempo)}</td>
                    <td className="px-5 py-4 text-gray-600 text-xs">{p.tanggal_kembali ? formatDate(p.tanggal_kembali) : '—'}</td>
                    <td className="px-5 py-4">
                      <span className={cn(
                        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
                        p.status === 'aktif' ? 'bg-blue-100 text-blue-700' :
                        p.status === 'terlambat' ? 'bg-red-100 text-red-600' :
                        'bg-gray-100 text-gray-500'
                      )}>
                        {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs">{getKeterangan(p)}</td>
                  </tr>
                );
              })}
              {filteredHistory.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-14 text-center">
                    <div className="flex flex-col items-center text-gray-400">
                      <Info className="w-7 h-7 mb-2 text-blue-200" />
                      <p className="text-sm">Tidak ada riwayat peminjaman.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}