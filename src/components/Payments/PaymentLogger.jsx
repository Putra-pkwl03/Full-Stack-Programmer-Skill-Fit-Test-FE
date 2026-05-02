import { CreditCard, Calendar, Check } from 'lucide-react';
import { useRef } from 'react';

const PaymentLogger = ({ houses, formData, setFormData, onSubmit, loading, handleTypeChange }) => {
  const months = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni", 
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  // Ref untuk memicu date picker saat container diklik
  const dateInputRef = useRef(null);

  return (
    <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6 h-full">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
          <CreditCard size={24} />
        </div>
        <h3 className="text-xl font-bold text-slate-800">Pencatatan Pembayaran</h3>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        {/* Nama Penghuni */}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nama Penghuni</label>
          <select 
            required
            className="w-full cursor-pointer bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700 appearance-none"
            value={formData.house_id}
            onChange={e => setFormData({...formData, house_id: e.target.value})}
          >
            <option value="">Pilih Penghuni...</option>
            {houses.map(h => (
              <option key={h.id} value={h.current_occupant?.id}>
                Blok {h.house_number} - {h.current_occupant?.resident?.full_name || 'Tidak ada penghuni'}
              </option>
            ))}
          </select>
        </div>

        {/* Tanggal Pembayaran dengan UI Kalender yang lebih baik */}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tanggal Pembayaran</label>
          <div 
            className="relative group cursor-pointer"
            onClick={() => dateInputRef.current?.showPicker()} // Membuka kalender saat area diklik
          >
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-blue-500 transition-colors">
              <Calendar size={20} />
            </div>
            <input 
              ref={dateInputRef}
              type="date"
              required
              className="w-full bg-slate-50 border-none p-4 pl-12 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700 cursor-pointer block"
              value={formData.payment_date || new Date().toISOString().split('T')[0]}
              onChange={e => setFormData({...formData, payment_date: e.target.value})}
            />
          </div>
        </div>

        {/* Tipe Iuran */}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tipe Iuran</label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'satpam', label: 'IURAN KEAMANAN', price: 100000 },
              { id: 'kebersihan', label: 'IURAN KEBERSIHAN', price: 15000 }
            ].map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => handleTypeChange(type.id)}
                className={`p-4 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer ${
                  formData.payment_type === type.id 
                  ? 'border-blue-600 bg-blue-50 ring-4 ring-blue-50' 
                  : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                <p className={`text-[10px] font-black tracking-tighter ${formData.payment_type === type.id ? 'text-blue-600' : 'text-slate-400'}`}>
                  {type.label}
                </p>
                <p className={`text-lg font-bold ${formData.payment_type === type.id ? 'text-blue-900' : 'text-slate-700'}`}>
                  Rp {type.price.toLocaleString('id-ID')}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Periode */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Periode (Bulan/Tahun)</label>
            <div className="flex gap-2">
              <select 
                className="flex-1 bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700 appearance-none cursor-pointer"
                value={formData.month}
                onChange={e => setFormData({...formData, month: parseInt(e.target.value)})}
              >
                {months.map((name, index) => (
                  <option key={index + 1} value={index + 1}>{name}</option>
                ))}
              </select>
              <input 
                type="number"
                className="w-24 bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-slate-700"
                value={formData.year}
                onChange={e => setFormData({...formData, year: parseInt(e.target.value)})}
              />
            </div>
          </div>
        </div>

        <button 
          type="submit"
          disabled={loading || !formData.house_id}
          className="w-full cursor-pointer py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-400 shadow-xl shadow-blue-100 flex items-center justify-center gap-2 transition-all active:scale-[0.98] mt-2"
        >
          {loading ? (
            <span className="flex items-center gap-2 italic">Memproses...</span>
          ) : (
            <><Check size={20} /> Catat Transaksi</>
          )}
        </button>
      </form>
    </div>
  );
};

export default PaymentLogger;