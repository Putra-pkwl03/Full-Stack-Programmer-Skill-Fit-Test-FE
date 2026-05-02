import React, { useState } from 'react'; // Tambahkan useState
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

const FinancialChart = ({ data }) => {
  // 1. Tambahkan state untuk mengontrol filter yang aktif
  const [view, setView] = useState('bulanan');

  const formatYAxis = (val) => {
    if (val === 0) return 0;
    return `${val / 1000000}jt`;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xl">
          <p className="text-sm font-bold text-slate-800 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center gap-2 text-xs font-medium">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></div>
              <span className="text-slate-500 capitalize">{entry.name}:</span>
              <span className="text-slate-800">
                {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(entry.value)}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Pendapatan vs Pengeluaran</h3>
          <p className="text-sm text-gray-400">
            Performa keuangan {view === 'bulanan' ? 'tahun 2026' : 'keseluruhan'}
          </p>
        </div>

        {/* 2. Update bagian Button Filter */}
        <div className="flex bg-gray-50 p-1 rounded-xl">
          <button 
            onClick={() => setView('bulanan')}
            className={`px-4 py-1.5 text-xs font-bold transition rounded-lg ${
              view === 'bulanan' 
              ? 'bg-white shadow-sm text-slate-800' 
              : 'text-gray-400 hover:text-slate-600'
            }`}
          >
            Bulanan
          </button>
          <button 
            onClick={() => setView('tahunan')}
            className={`px-4 py-1.5 text-xs font-bold transition rounded-lg ${
              view === 'tahunan' 
              ? 'bg-white shadow-sm text-slate-800' 
              : 'text-gray-400 hover:text-slate-600'
            }`}
          >
            Tahunan
          </button>
        </div>
      </div>
      
      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {/* 3. Logika tampilan data: 
              Jika 'tahunan', kita mungkin perlu memproses data agar hanya muncul 1 bar total 
              Atau untuk sementara tetap tampilkan data yang ada */}
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            {/* ... sisa kode chart sama ... */}
            <defs>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="month" 
              stroke="#cbd5e1" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
              dy={10} 
            />
            <YAxis 
              stroke="#cbd5e1" 
              fontSize={11} 
              tickLine={false} 
              axisLine={false} 
              tickFormatter={formatYAxis} 
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              name="Pendapatan"
              type="monotone" 
              dataKey="income" 
              stroke="#3b82f6" 
              fillOpacity={1} 
              fill="url(#colorIncome)" 
              strokeWidth={4}
              dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
            <Area 
              name="Pengeluaran"
              type="monotone" 
              dataKey="expense" 
              stroke="#1e293b" 
              strokeWidth={3}
              strokeDasharray="5 5"
              fill="transparent"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex gap-6 mt-6 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Total Pendapatan</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-slate-800"></div>
          <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Total Pengeluaran</span>
        </div>
      </div>
    </div>
  );
};

export default FinancialChart;