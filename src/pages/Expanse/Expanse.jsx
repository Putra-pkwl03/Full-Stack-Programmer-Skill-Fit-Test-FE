import { useEffect, useState, useRef } from 'react';
import { getExpenses, createExpense, deleteExpense } from '../../api/ExpanseService';
import { Plus, Trash2, Wallet, Calendar, ReceiptText, Search } from 'lucide-react';
import Swal from 'sweetalert2';

const Expense = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const dateInputRef = useRef(null); // Ref untuk memicu kalender

  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    expense_date: new Date().toISOString().split('T')[0]
  });

  // Logika Tombol Aktif: Pastikan deskripsi ada isinya dan nominal > 0
  const isFormValid = formData.description.trim() !== '' && formData.amount > 0 && formData.expense_date !== '';

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await getExpenses();
      setExpenses(res.data.data);
    } catch (e) {
      Swal.fire('Error', 'Gagal memuat data pengeluaran', 'error');
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    try {
      await createExpense(formData);
      Swal.fire('Berhasil', 'Pengeluaran berhasil dicatat', 'success');
      setFormData({ 
        description: '', 
        amount: '', 
        expense_date: new Date().toISOString().split('T')[0] 
      });
      loadData();
    } catch (e) {
      Swal.fire('Error', 'Gagal menyimpan data', 'error');
    }
  };

  // Fungsi untuk memicu kalender saat container di klik
  const handleDateClick = () => {
    if (dateInputRef.current) {
      dateInputRef.current.showPicker(); // API modern untuk memicu kalender browser
    }
  };

  const totalExpense = expenses.reduce((acc, curr) => acc + parseInt(curr.amount), 0);

  const filteredExpenses = expenses.filter(exp => 
    exp.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <p className="text-xl lg:text-3xl font-bold text-gray-600">Pengeluaran RT</p>
          <p className="text-slate-400 lg:text-lg text-sm font-medium">Catat semua pengeluaran operasional perumahan</p>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl border border-slate-100 shadow-sm text-right">
          <p className="lg:text-[10px] text-xs font-black text-slate-400 uppercase tracking-widest">Total Pengeluaran</p>
          <p className="lg:text-2xl text-md font-black text-red-500">Rp {totalExpense.toLocaleString('id-ID')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Input */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm sticky top-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-600 rounded-lg text-white"><Plus size={18} /></div>
              <h3 className="font-bold text-slate-700">Catat Pengeluaran Baru</h3>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Deskripsi</label>
                <input 
                  type="text" required
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl mt-1 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="Contoh: Gaji Satpam April"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Nominal (Rp)</label>
                <input 
                  type="number" required
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl mt-1 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold"
                  placeholder="0"
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                />
              </div>
              <div onClick={handleDateClick} className="cursor-pointer group">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Tanggal (Klik untuk Pilih)</label>
                <div className="relative">
                  <input 
                    ref={dateInputRef}
                    type="date" required
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl mt-1 focus:ring-2 focus:ring-blue-500 outline-none transition-all pointer-events-auto"
                    value={formData.expense_date}
                    onChange={(e) => setFormData({...formData, expense_date: e.target.value})}
                  />
                  <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-blue-500 transition-colors" size={18} />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={!isFormValid}
                className={`w-full cursor-pointer py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-400 shadow-xl shadow-blue-100 flex items-center justify-center gap-2 transition-all active:scale-[0.98]
                  ${isFormValid 
                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200' 
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'}`}
              >
                <Plus size={18} />
                Simpan Transaksi
              </button>
            </form>
          </div>
        </div>

        {/* Tabel List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari pengeluaran..." 
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-100 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Keterangan</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Tanggal</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Nominal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredExpenses.length > 0 ? (
                  filteredExpenses.map((exp) => (
                    <tr key={exp.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-red-50 text-red-500 rounded-lg"><ReceiptText size={16} /></div>
                          <span className="font-bold text-slate-700">{exp.description}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center text-slate-500 font-bold">
                        {new Date(exp.expense_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </td>
                      <td className="px-6 py-4 font-black text-slate-900">
                        Rp {parseInt(exp.amount).toLocaleString('id-ID')}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="py-20 text-center text-slate-400 italic">Belum ada data pengeluaran.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Expense;