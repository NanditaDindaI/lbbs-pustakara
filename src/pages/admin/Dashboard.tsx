import React from 'react';
import { useStore } from '../../store/useStore';
import { BookOpen, Users, Clock, AlertTriangle, Waves } from 'lucide-react';
import { formatDate } from '../../lib/utils';
import { useFlash } from '../../components/FlashMessage';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { buku, anggota, peminjaman, checkTerlambat, kembalikanBuku } = useStore();
  const { setFlash } = useFlash();

  React.useEffect(() => { checkTerlambat(); }, [checkTerlambat]);

  const totalBuku = buku.length;
  const anggotaAktif = anggota.filter(a => a.status === 'aktif').length;
  const dipinjam = peminjaman.filter(p => p.status === 'aktif').length;
  const terlambat = peminjaman.filter(p => p.status === 'terlambat').length;

  const peminjamanTerbaru = [...peminjaman]
    .sort((a, b) => new Date(b.tanggal_pinjam).getTime() - new Date(a.tanggal_pinjam).getTime())
    .slice(0, 5);

  const getAnggotaName = (id: number) => anggota.find(a => a.id === id)?.nama_lengkap || 'Unknown';
  const getBukuTitle = (id: number) => buku.find(b => b.id === id)?.judul || 'Unknown';

  const handleProsesKembali = (id: number) => {
    if (confirm('Proses pengembalian buku ini?')) {
      kembalikanBuku(id);
      setFlash('Buku berhasil dikembalikan', 'success');
    }
  };

  const statsData = peminjaman.reduce((acc, p) => {
    const month = new Date(p.tanggal_pinjam).toLocaleString('id-ID', { month: 'short' });
    const existing = acc.find(item => item.name === month);
    if (existing) existing.peminjaman += 1;
    else acc.push({ name: month, peminjaman: 1 });
    return acc;
  }, [] as { name: string; peminjaman: number }[]);

  const chartData = statsData.length > 0 ? statsData : [
    { name: 'Jan', peminjaman: 0 }, { name: 'Feb', peminjaman: 0 }, { name: 'Mar', peminjaman: 0 },
  ];

  const statCards = [
    { label: 'Total Koleksi Buku', value: totalBuku, icon: BookOpen, color: '#0B5FA5', bg: '#e8f4fd', border: '#dbeafe' },
    { label: 'Anggota Aktif', value: anggotaAktif, icon: Users, color: '#0f9d58', bg: '#dcfce7', border: '#bbf7d0' },
    { label: 'Sedang Dipinjam', value: dipinjam, icon: Clock, color: '#0096c7', bg: '#e0f7fa', border: '#b2ebf2' },
    { label: 'Terlambat', value: terlambat, icon: AlertTriangle, color: '#d93025', bg: '#fee2e2', border: '#fecaca' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="rounded-2xl p-5 flex items-center justify-between overflow-hidden relative" style={{ background: 'linear-gradient(135deg, #0a3d62, #0096c7)' }}>
        <div className="relative z-10">
          <p className="text-white/70 text-xs font-medium uppercase tracking-widest mb-1">Selamat datang kembali</p>
          <h2 className="text-white text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Panel Admin Pustakara</h2>
          <p className="text-white/60 text-xs mt-1">Kelola koleksi samudra ilmu Anda</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-white/20 relative z-10">
          <Waves className="w-8 h-8" />
        </div>
        {/* Bubble decorations */}
        <div className="absolute right-16 top-0 w-24 h-24 rounded-full opacity-10" style={{ background: 'rgba(144,224,239,0.4)', transform: 'translateY(-30%)' }} />
        <div className="absolute right-4 bottom-0 w-14 h-14 rounded-full opacity-10" style={{ background: 'rgba(144,224,239,0.4)', transform: 'translateY(30%)' }} />
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, icon: Icon, color, bg, border }) => (
          <div key={label} className="rounded-2xl p-5 flex items-center justify-between shadow-sm" style={{ background: 'white', border: `1px solid ${border}` }}>
            <div>
              <p className="text-xs font-medium text-gray-500 mb-1">{label}</p>
              <h3 className="text-3xl font-bold" style={{ color }}>{value}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: bg }}>
              <Icon className="w-6 h-6" style={{ color }} />
            </div>
          </div>
        ))}
      </div>

      {/* Chart + Aktivitas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 rounded-2xl overflow-hidden shadow-sm" style={{ background: 'white', border: '1px solid #dbeafe' }}>
          <div className="px-6 py-4 flex items-center gap-2" style={{ borderBottom: '1px solid #e8f4fd' }}>
            <div className="w-1 h-4 rounded-full" style={{ background: 'linear-gradient(#0a3d62, #0096c7)' }} />
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Statistik Peminjaman</h3>
          </div>
          <div className="p-5 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e8f4fd" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip
                  cursor={{ fill: '#f0f8ff' }}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #dbeafe', boxShadow: '0 4px 12px rgba(11,95,165,0.1)' }}
                />
                <Bar dataKey="peminjaman" fill="url(#oceanGrad)" radius={[6, 6, 0, 0]} maxBarSize={40} />
                <defs>
                  <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0096c7" />
                    <stop offset="100%" stopColor="#0a3d62" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Aktivitas terkini */}
        <div className="rounded-2xl overflow-hidden shadow-sm" style={{ background: 'white', border: '1px solid #dbeafe' }}>
          <div className="px-6 py-4 flex items-center gap-2" style={{ borderBottom: '1px solid #e8f4fd' }}>
            <div className="w-1 h-4 rounded-full" style={{ background: 'linear-gradient(#0a3d62, #0096c7)' }} />
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Aktivitas Terkini</h3>
          </div>
          <div className="p-5">
            {peminjamanTerbaru.length === 0 ? (
              <p className="text-center text-sm text-gray-400 py-4">Belum ada aktivitas.</p>
            ) : (
              <div className="space-y-4">
                {peminjamanTerbaru.slice(0, 4).map(p => (
                  <div key={p.id} className="flex gap-3 text-sm">
                    <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: '#0096c7' }} />
                    <div>
                      <p className="text-gray-700 text-xs leading-relaxed">
                        <span className="font-semibold text-gray-900">{getAnggotaName(p.anggota_id)}</span>{' '}
                        meminjam buku <span className="italic text-gray-600">{getBukuTitle(p.buku_id)}</span>
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{formatDate(p.tanggal_pinjam)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabel peminjaman aktif */}
      <div className="rounded-2xl overflow-hidden shadow-sm" style={{ background: 'white', border: '1px solid #dbeafe' }}>
        <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #0a3d62, #0B5FA5, #0096c7, #48cae4)' }} />
        <div className="px-5 py-4 flex items-center gap-2" style={{ borderBottom: '1px solid #e8f4fd' }}>
          <div className="w-1 h-4 rounded-full" style={{ background: 'linear-gradient(#0a3d62, #0096c7)' }} />
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Daftar Peminjaman Aktif</h3>
        </div>
        <div className="overflow-x-auto w-full">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead style={{ background: '#f0f8ff', borderBottom: '1px solid #dbeafe' }}>
              <tr>
                {['Nama Anggota', 'Judul Buku', 'Tgl Pinjam', 'Batas Kembali', 'Status', 'Aksi'].map(h => (
                  <th key={h} className="px-5 py-3 text-xs font-semibold uppercase tracking-wider" style={{ color: '#0B5FA5' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: '#e8f4fd' }}>
              {peminjamanTerbaru.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-gray-400 text-sm">Belum ada transaksi peminjaman.</td>
                </tr>
              ) : peminjamanTerbaru.map(p => (
                <tr key={p.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="px-5 py-4 font-semibold text-gray-900">{getAnggotaName(p.anggota_id)}</td>
                  <td className="px-5 py-4 text-gray-600 max-w-[200px] truncate">{getBukuTitle(p.buku_id)}</td>
                  <td className="px-5 py-4 text-gray-600 text-xs">{formatDate(p.tanggal_pinjam)}</td>
                  <td className="px-5 py-4 text-gray-600 text-xs">{formatDate(p.tanggal_jatuh_tempo)}</td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      p.status === 'aktif' ? 'bg-blue-100 text-blue-700' :
                      p.status === 'terlambat' ? 'bg-red-100 text-red-600' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    {(p.status === 'aktif' || p.status === 'terlambat') && (
                      <button
                        onClick={() => handleProsesKembali(p.id)}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-all hover:opacity-80"
                        style={{ background: '#fef9c3', color: '#854d0e' }}
                      >
                        Proses
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}