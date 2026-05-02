import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';

const SummaryCards = ({ summary, formatIDR }) => {
  const balance = summary.total_income - summary.total_expense;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white p-4 rounded-2xl border shadow-sm flex items-center gap-4">
        <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl"><TrendingUp size={24} /></div>
        <div>
          <p className="text-xs text-gray-500 font-medium">Total Pemasukan</p>
          <p className="text-lg font-bold text-emerald-600">{formatIDR(summary.total_income)}</p>
        </div>
      </div>
      <div className="bg-white p-4 rounded-2xl border shadow-sm flex items-center gap-4">
        <div className="p-3 bg-rose-100 text-rose-600 rounded-xl"><TrendingDown size={24} /></div>
        <div>
          <p className="text-xs text-gray-500 font-medium">Total Pengeluaran</p>
          <p className="text-lg font-bold text-rose-600">{formatIDR(summary.total_expense)}</p>
        </div>
      </div>
      <div className="bg-slate-800 p-4 rounded-2xl shadow-lg flex items-center gap-4">
        <div className="p-3 bg-slate-700 text-white rounded-xl"><Wallet size={24} /></div>
        <div>
          <p className="text-xs text-slate-400 font-medium">Saldo Bulan Ini</p>
          <p className={`text-lg font-bold ${balance >= 0 ? 'text-white' : 'text-rose-400'}`}>
            {formatIDR(balance)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;