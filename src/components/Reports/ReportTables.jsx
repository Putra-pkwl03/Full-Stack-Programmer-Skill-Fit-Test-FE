import { ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

export const IncomeTable = ({ data, formatIDR }) => (
  <div className="space-y-4">
    <div className="flex items-center gap-2 text-emerald-600 font-bold px-1">
      <ArrowUpCircle size={20} />
      <h3>Rincian Pemasukan (Iuran)</h3>
    </div>
    <div className="bg-white border rounded-2xl overflow-hidden shadow-sm">
      <table className="w-full text-sm text-left">
        <thead className="bg-emerald-50 text-emerald-700">
          <tr>
            <th className="p-4">Unit / Penghuni</th>
            <th className="p-4 text-center">Jenis</th>
            <th className="p-4 text-right">Jumlah</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {data.map((item, idx) => (
            <tr key={idx} className="hover:bg-slate-50 transition-colors">
              <td className="p-4">
                <div className="font-bold text-slate-700">Blok {item.occupant?.house?.house_number}</div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">{item.occupant?.resident?.full_name}</div>
              </td>
              <td className="p-4 text-center">
                <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${item.type === 'trash' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                  {item.type === 'trash' ? 'Kebersihan' : 'Keamanan'}
                </span>
              </td>
              <td className="p-4 text-right font-semibold text-emerald-600">{formatIDR(item.amount)}</td>
            </tr>
          ))}
          {data.length === 0 && (
            <tr><td colSpan="3" className="p-10 text-center text-gray-400">Belum ada pemasukan bulan ini</td></tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

export const ExpenseTable = ({ data, formatIDR }) => (
  <div className="space-y-4">
    <div className="flex items-center gap-2 text-rose-600 font-bold px-1">
      <ArrowDownCircle size={20} />
      <h3>Rincian Pengeluaran Kas</h3>
    </div>
    <div className="bg-white border rounded-2xl overflow-hidden shadow-sm">
      <table className="w-full text-sm text-left">
        <thead className="bg-rose-50 text-rose-700">
          <tr>
            <th className="p-4">Keterangan Pengeluaran</th>
            <th className="p-4 text-right">Jumlah</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {data.map((item, idx) => (
            <tr key={idx} className="hover:bg-slate-50 transition-colors">
              <td className="p-4">
                <div className="font-medium text-slate-700">{item.description}</div>
                <div className="text-[11px] text-slate-400">{item.expense_date}</div>
              </td>
              <td className="p-4 text-right font-bold text-rose-600">{formatIDR(item.amount)}</td>
            </tr>
          ))}
          {data.length === 0 && (
            <tr><td colSpan="2" className="p-10 text-center text-gray-400">Tidak ada pengeluaran bulan ini</td></tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);