import { Filter, Download } from 'lucide-react';

const StatusTracker = ({ payments = [] }) => {
  // Helper untuk menentukan warna status secara dinamis
  const getStatusStyles = (status) => {
    switch (status?.toUpperCase()) {
      case 'PAID':
      case 'LUNAS':
        return 'bg-emerald-100 text-emerald-600';
      case 'PENDING':
      case 'PROSES':
        return 'bg-amber-100 text-amber-600';
      case 'OVERDUE':
      case 'TERLAMBAT':
        return 'bg-rose-100 text-rose-600';
      default:
        return 'bg-slate-100 text-slate-600';
    }
  };

  // Helper untuk menerjemahkan label status
  const translateStatus = (status) => {
    const map = {
      'PAID': 'LUNAS',
      'PENDING': 'PROSES',
      'OVERDUE': 'TERLAMBAT'
    };
    return map[status?.toUpperCase()] || status;
  };

  return (
    <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Table Header */}
      <div className="p-8 border-b border-slate-50 flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-800 tracking-tight">Pelacak Status</h3>
          <p className="text-sm text-slate-400 font-medium">Ringkasan langsung akun warga</p>
        </div>
        <div className="flex gap-2">
          <button className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all" title="Filter">
            <Filter size={18} />
          </button>
          <button className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all" title="Unduh Laporan">
            <Download size={18} />
          </button>
        </div>
      </div>

      {/* Table Body */}
      <div className="flex-1 overflow-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-white z-10">
            <tr className="border-b border-slate-50">
              <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Penghuni</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Unit</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Jumlah</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
            </tr>
          </thead>
         <tbody className="divide-y divide-slate-50">
  {payments.length > 0 ? (
    payments.map((row, i) => (
      <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
        <td className="px-8 py-4"> {/* Padding dikurangi sedikit agar seimbang */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-slate-400 font-bold text-[10px]">
              {row.name?.charAt(0)}
            </div>
            {/* Ukuran Nama dikecilkan ke text-xs */}
            <span className="font-bold text-slate-700 text-xs group-hover:text-blue-600 transition-colors">
              {row.name}
            </span>
          </div>
        </td>
        {/* Ukuran Unit dikecilkan ke text-xs */}
        <td className="px-8 py-4 font-medium text-slate-500 text-xs">
          {row.unit}
        </td>
        {/* Ukuran Nominal dikecilkan ke text-xs */}
        <td className="px-8 py-4 font-bold text-slate-900 text-xs">
          Rp {row.amount?.toLocaleString('id-ID')}
        </td>
        <td className="px-8 py-4">
          <span className={`px-3 py-1 rounded-full text-[9px] font-black tracking-tighter inline-flex items-center gap-1.5 ${getStatusStyles(row.status)}`}>
            <span className="w-1 h-1 rounded-full bg-current" />
            {translateStatus(row.status)}
          </span>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan="4" className="px-8 py-20 text-center text-slate-400 text-xs font-medium italic">
        Tidak ada data transaksi yang tersedia untuk periode ini.
      </td>
    </tr>
  )}
</tbody>
        </table>
      </div>
    </div>
  );
};

export default StatusTracker;