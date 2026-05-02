import React, { useEffect, useState } from 'react';
import { Users, Home, Wallet, Download, Plus, ArrowUpCircle, ArrowDownCircle, CreditCard } from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import FinancialChart from '../../components/dashboard/FinancialChart';

// Import services
import { getFinancialSummary } from '../../api/reportService';
import { getHouses } from '../../api/houseService';
import { getResidents } from '../../api/residentService';

const Dashboard = () => {
  const [data, setData] = useState({
    financial: null,
    houseStats: { total: 0, occupied: 0 },
    residentCount: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
    try {
      setLoading(true);
      
      const [finRes, houseRes, residentRes] = await Promise.all([
        getFinancialSummary(2026),
        getHouses(),
        getResidents()
      ]);

      // DEBUG: Aktifkan ini di console browser untuk melihat struktur aslinya
    //   console.log("House Response:", houseRes);
    //   console.log("Resident Response:", residentRes);

      const houses = houseRes.data?.data || houseRes.data || [];
      const residents = residentRes.data?.data || residentRes.data || [];
      const financial = finRes.data || finRes;

      const totalHouses = houses.length;
      const occupiedHouses = houses.filter(h => h.status === 'occupied').length;

      setData({
        financial: financial,
        houseStats: {
          total: totalHouses,
          occupied: occupiedHouses
        },
        residentCount: residents.length
      });
    } catch (error) {
      console.error("Gagal sinkronisasi dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

    fetchAllData();
  }, []);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val || 0);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="p-10 text-center">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="font-medium text-slate-500 animate-pulse">Tunggu Sebentar...</p>
        </div>
      </div>
    );
  }

  const { financial, houseStats, residentCount } = data;
  const occupancyRate = houseStats.total > 0 ? Math.round((houseStats.occupied / houseStats.total) * 100) : 0;

  return (
    <div className="max-w-[1600px] mx-auto animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <p className="text-xl lg:text-3xl font-bold text-gray-600 tracking-tight">
  Ringkasan Eksekutif
</p>
        </div>
        <div className="flex gap-3">
          <button className="px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-gray-50 transition shadow-sm flex items-center gap-2">
            <Home  size={18} /> Rumah
          </button>
          <button className="px-5 py-2.5 bg-blue-600 rounded-xl text-sm font-bold text-white hover:bg-blue-700 transition shadow-md shadow-blue-200 flex items-center gap-2">
            <CreditCard size={18} /> Pembayaran
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard 
          title="Total Penduduk" 
          value={residentCount} 
          subValue="Jiwa terdaftar" 
          icon={Users} 
          colorClass="bg-blue-50" 
          iconColor="text-blue-600" 
        />
        <StatCard 
          title="Rumah Terisi" 
          value={`${houseStats.occupied}/${houseStats.total}`} 
          subValue={`Tingkat Hunian ${occupancyRate}%`} 
          icon={Home} 
          colorClass="bg-indigo-50" 
          iconColor="text-indigo-600" 
        />
        <StatCard 
          title="Saldo Kas Saat Ini" 
          value={formatCurrency(financial?.summary?.saldo_akhir)} 
          subValue="Saldo tersedia" 
          icon={Wallet} 
          colorClass="bg-emerald-50" 
          iconColor="text-emerald-600" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Grafik */}
        <div className="lg:col-span-2">
          <FinancialChart data={financial?.chart_data || []} />
        </div>
        
        {/* Rincian Samping */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-slate-800 text-lg mb-8">Rincian Saldo Kas</h3>
          <div className="space-y-8">
             <div className="flex items-center justify-between">
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                    <ArrowUpCircle size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase">Total Pemasukan</p>
                    <p className="text-lg font-bold text-slate-800">{formatCurrency(financial?.summary?.total_pemasukan)}</p>
                  </div>
                </div>
             </div>

             <div className="flex items-center justify-between">
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600">
                    <ArrowDownCircle size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase">Total Pengeluaran</p>
                    <p className="text-lg font-bold text-slate-800">{formatCurrency(financial?.summary?.total_pengeluaran)}</p>
                  </div>
                </div>
             </div>

             <hr className="border-gray-100" />

             <div className="bg-slate-50 p-6 rounded-2xl">
               <p className="text-sm font-medium text-slate-600 leading-relaxed">
                 Saat ini terdapat <span className="font-bold text-slate-900">{houseStats.total - houseStats.occupied} rumah kosong</span>. 
                 Data ini disinkronkan langsung dari database RT kamu.
               </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;