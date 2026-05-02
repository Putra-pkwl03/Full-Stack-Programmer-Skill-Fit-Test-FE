import { X, Home } from 'lucide-react';

const EditHouseModal = ({ isOpen, onClose, formData, setFormData, onSubmit }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md flex justify-center items-center z-[999] p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-[2rem] w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
               <Home size={20} className="text-blue-600" />
               <h3 className="text-2xl font-bold text-slate-900">Edit Unit</h3>
            </div>
            <p className="text-sm text-slate-500">Perbarui informasi properti dan status hunian.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition cursor-pointer">
            <X size={20} className="text-slate-400" />
          </button>
        </div>
        
        {/* Form */}
        <form onSubmit={onSubmit} className="space-y-5">
          
          {/* Input Nomor Rumah */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Nomor Rumah</label>
            <input 
              required
              type="text"
              placeholder="Contoh: A-12 atau 104"
              className="w-full bg-slate-50 border-none p-3.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 font-medium"
              value={formData.house_number}
              onChange={e => setFormData({...formData, house_number: e.target.value})}
            />
          </div>

          {/* Pemilihan Status */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Status Properti</label>
            <select 
              className="w-full bg-slate-50 border-none p-3.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-700 font-medium cursor-pointer"
              value={formData.status}
              onChange={e => setFormData({...formData, status: e.target.value})}
            >
              <option value="vacant">Kosong (Tersedia)</option>
              <option value="occupied">Terisi (Dihuni)</option>
            </select>
          </div>

          {/* Tombol Aksi */}
          <div className="flex gap-3 pt-4">
            <button 
              type="button" 
              onClick={onClose} 
              className="flex-1 px-4 py-3.5 border-none bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition cursor-pointer"
            >
              Batal
            </button>
            <button 
              type="submit" 
              className="flex-1 px-4 py-3.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-100 transition cursor-pointer"
            >
              Perbarui Unit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditHouseModal;