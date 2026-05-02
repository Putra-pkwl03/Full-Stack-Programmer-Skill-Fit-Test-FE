import React from 'react';
import { CreditCard, X } from 'lucide-react';

const PaymentHistoryModal = ({ isOpen, onClose, data }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500 rounded-2xl text-white shadow-lg shadow-emerald-100">
              <CreditCard size={24} />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-800">Riwayat Transaksi</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Laporan Keuangan Lengkap</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-3 bg-white border border-slate-200 text-slate-400 hover:text-red-500 hover:border-red-100 rounded-2xl transition-all shadow-sm"
          >
            <X size={20} />
          </button>
        </div>
        
        {/* Body dengan Custom Scrollbar */}
        <div className="p-8 max-h-[60vh] overflow-y-auto overflow-x-hidden 
          scrollbar-thin 
          scrollbar-thumb-slate-200 
          scrollbar-track-transparent 
          hover:scrollbar-thumb-slate-300
          [&::-webkit-scrollbar]:w-2
          [&::-webkit-scrollbar-track]:bg-transparent
          [&::-webkit-scrollbar-thumb]:bg-slate-200
          [&::-webkit-scrollbar-thumb]:rounded-full
          hover:[&::-webkit-scrollbar-thumb]:bg-slate-300 transition-all">
          
          <table className="w-full text-left">
            <thead className="sticky top-0 bg-white z-10">
              <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                <th className="pb-4 bg-white">Layanan</th>
                <th className="pb-4 bg-white">Periode</th>
                <th className="pb-4 bg-white">Nominal</th>
                <th className="pb-4 bg-white text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {data && data.length > 0 ? (
                data.map((p, i) => (
                  <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 font-bold text-slate-700 uppercase text-xs group-hover:text-blue-600 transition-colors">
                      {p.jenis === 'trash' ? 'Sampah' : 'Satpam'}
                    </td>
                    <td className="py-4 text-slate-500 text-xs font-medium">
                      {p.bulan}/{p.tahun}
                    </td>
                    <td className="py-4 font-black text-slate-900 text-xs">
                      Rp {parseInt(p.jumlah || p.nominal || 0).toLocaleString('id-ID')}
                    </td>
                    <td className="py-4 text-right">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-black uppercase">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                        Lunas
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="py-10 text-center text-slate-400 italic">Tidak ada riwayat transaksi.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Footer */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
          <button 
            onClick={onClose}
            className="bg-slate-800 text-white px-10 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-700 hover:shadow-lg transition-all active:scale-95"
          >
            Tutup Jendela
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistoryModal;