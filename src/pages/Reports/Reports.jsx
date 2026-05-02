import { useEffect, useState } from 'react';
import YearlyChart from '../../components/Reports/YearlyChart';
import ReportHeader from '../../components/Reports/ReportHeader';
import SummaryCards from '../../components/Reports/SummaryCards';
import { IncomeTable, ExpenseTable } from '../../components/Reports/ReportTables';
import { getMonthlyDetail, getFinancialSummary } from '../../api/reportService';

const Reports = () => {
  const [report, setReport] = useState({ incomes: [], expenses: [] });
  const [summary, setSummary] = useState({ total_income: 0, total_expense: 0 });
  const [yearlyData, setYearlyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({
    month: new Date().getMonth() + 1,
    year: 2026
  });

  const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

  useEffect(() => { fetchAllData(); }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [resMonthly, resYearly] = await Promise.all([
        getMonthlyDetail(filter.month, filter.year),
        getFinancialSummary(filter.year)
      ]);

      if (resMonthly?.data) {
        setReport({
          incomes: resMonthly.data.details?.incomes || [],
          expenses: resMonthly.data.details?.expenses || []
        });
        setSummary({
          total_income: resMonthly.data.total_income || 0,
          total_expense: resMonthly.data.total_expense || 0
        });
      }
      setYearlyData(resYearly?.chart_data || []);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatIDR = (val) => new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(val);

  return (
    <div className="space-y-6 pb-10">
      <ReportHeader 
        filter={filter} 
        setFilter={setFilter} 
        onSearch={fetchAllData} 
        months={months} 
      />

      {!loading && (
        <>
          <SummaryCards summary={summary} formatIDR={formatIDR} />
          
          {/* Main Content: Chart (Left) & Tables (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Bagian Kiri: Chart (Mengambil 7 dari 12 kolom) */}
            <div className="lg:col-span-7 bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm h-full">
               <YearlyChart data={yearlyData} />
            </div>

            {/* Bagian Kanan: Tables (Mengambil 5 dari 12 kolom) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Box Pemasukan dengan Scroll */}
              <div className="space-y-2">
                <div className="max-height-[400px] overflow-y-auto scrollbar-hide rounded-2xl border border-slate-100">
                  <IncomeTable data={report.incomes} formatIDR={formatIDR} />
                </div>
              </div>

              {/* Box Pengeluaran dengan Scroll */}
              <div className="space-y-2">
                <div className="max-height-[400px] overflow-y-auto scrollbar-hide rounded-2xl border border-slate-100">
                  <ExpenseTable data={report.expenses} formatIDR={formatIDR} />
                </div>
              </div>

            </div>
          </div>
        </>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium">Menyusun Laporan...</p>
        </div>
      )}
    </div>
  );
};

export default Reports;