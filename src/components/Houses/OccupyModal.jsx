import { X, Calendar } from 'lucide-react';
import { useRef } from 'react';

const OccupyModal = ({ isOpen, onClose, selectedHouse, residents, occupyData, setOccupyData, onSubmit }) => {
  const dateInputRef = useRef(null);
  
  const handleIconClick = () => {
    // Memaksa kalender muncul saat ikon diklik
    if (dateInputRef.current) {
      if ('showPicker' in HTMLInputElement.prototype) {
        dateInputRef.current.showPicker();
      } else {
        dateInputRef.current.focus();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md flex justify-center items-center z-[999] p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-[2rem] w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">Tetapkan Penghuni</h3>
            <p className="text-sm text-slate-500">Unit: <span className="font-bold text-blue-600">{selectedHouse?.house_number}</span></p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition cursor-pointer">
            <X size={20} className="text-slate-400" />
          </button>
        </div>
        
        <form onSubmit={onSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pilih Warga</label>
            <select 
              required
              className="w-full cursor-pointer bg-slate-50 border-none p-3.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 font-medium"
              value={occupyData.resident_id}
              onChange={e => setOccupyData({...occupyData, resident_id: e.target.value})}
            >
             <option value="">Pilih Penghuni</option>
  {Array.isArray(residents) && residents.map((res) => (
    <option key={res.id} value={res.id}>{res.full_name}</option>
  ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Tanggal Mulai Huni
            </label>
            <div 
              className="relative group cursor-pointer" 
              onClick={handleIconClick} 
            >
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors z-10">
                <Calendar size={18} />
              </div>
              
              <input 
                ref={dateInputRef} 
                required
                type="date"
                className="w-full bg-slate-50 border-none pl-12 pr-4 py-3.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 font-medium transition-all appearance-none cursor-pointer"
                value={occupyData.start_date || ''}
                onChange={e => setOccupyData({...occupyData, start_date: e.target.value})}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              type="button" 
              onClick={onClose} 
              className="flex-1 px-2 py-3.5 border-none bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition cursor-pointer"
            >
              Batal
            </button>
            <button 
              type="submit" 
              className="flex-1 px-2 py-3.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-100 transition cursor-pointer"
            >
              Konfirmasi Penghuni
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OccupyModal;