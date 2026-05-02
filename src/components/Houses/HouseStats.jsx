import { Home, LayoutGrid, CheckCircle } from 'lucide-react';

const HouseStats = ({ houses = [] }) => {
  // Hitung data berdasarkan props dari BE
  const totalHouses = houses.length;
  const occupiedCount = houses.filter(h => h.status === 'occupied').length;
  const vacantCount = houses.filter(h => h.status === 'vacant').length;
  
  // Hitung persentase hunian
  const occupancyRate = totalHouses > 0 
    ? ((occupiedCount / totalHouses) * 100).toFixed(1) 
    : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Card 1: Persentase Hunian */}
      <div className="bg-slate-700 p-8 rounded-3xl text-white relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Occupancy Rate</p>
          <h2 className="text-4xl font-black mb-1">{occupancyRate}%</h2>
          <p className="text-emerald-400 text-xs font-bold">
            {occupiedCount} dari {totalHouses} unit terisi
          </p>
        </div>
        <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
          <Home size={120} />
        </div>
      </div>

      {/* Card 2: Unit Kosong */}
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Vacant Units</p>
            <p className="text-lg font-black text-green-900 mb-1">{vacantCount} Unit</p>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Siap Huni</p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
            <LayoutGrid size={24} />
          </div>
        </div>
      </div>

      {/* Card 3: Total Aset */}
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Total Inventory</p>
            <p className="text-lg font-black text-green-900 mb-1">{totalHouses} Unit</p>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Terdaftar di Sistem</p>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
            <CheckCircle size={24} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HouseStats;