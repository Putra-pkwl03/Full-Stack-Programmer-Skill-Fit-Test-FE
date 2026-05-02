import { Users, UserCheck, UserMinus } from 'lucide-react';

const ResidentStats = ({ residents }) => {
  const total = residents.length;
  const permanent = residents.filter(r => r.resident_status === 'permanent').length;
  const contract = residents.filter(r => r.resident_status === 'contract').length;

  const stats = [
    { label: 'Total Penghuni', value: total, icon: <Users />, color: 'bg-blue-50 text-blue-600' },
    { label: 'Warga Tetap', value: permanent, icon: <UserCheck />, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Warga Kontrak', value: contract, icon: <UserMinus />, color: 'bg-amber-50 text-amber-600' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {stats.map((stat, i) => (
        <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-5 transition-all hover:shadow-md">
          <div className={`p-4 rounded-2xl ${stat.color}`}>
            {stat.icon}
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <h4 className="text-2xl font-black text-slate-800">{stat.value}</h4>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ResidentStats;