import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend 
} from 'recharts';

const YearlyChart = ({ data }) => {
  const formatYAxis = (value) => {
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}jt`;
    if (value >= 1000) return `${value / 1000}rb`;
    return value;
  };

  const formatTooltip = (value) => 
    new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR', 
      maximumFractionDigits: 0 
    }).format(value);

  return (
    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm w-full h-[450px]">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-700">Tren Arus Kas</h3>
        <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Statistik Pemasukan & Pengeluaran Tahunan</p>
      </div>
      
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorIn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorOut" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis 
            dataKey="month" 
            axisLine={false} 
            tickLine={false} 
            tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 600}}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{fill: '#94a3b8', fontSize: 11}}
            tickFormatter={formatYAxis}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
            formatter={formatTooltip}
          />
          <Legend verticalAlign="top" align="right" iconType="circle" />
          <Area 
            name="Pemasukan"
            type="monotone" 
            dataKey="income"  
            stroke="#10b981" 
            strokeWidth={3}
            fill="url(#colorIn)" 
          />
          <Area 
            name="Pengeluaran"
            type="monotone" 
            dataKey="expense" 
            stroke="#f43f5e" 
            strokeWidth={3}
            fill="url(#colorOut)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default YearlyChart;9