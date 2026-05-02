import React from 'react';
import { Camera } from 'lucide-react';

const ResidentModal = ({ 
  show, 
  onClose, 
  onSubmit, 
  editingId, 
  formData, 
  setFormData 
}) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex justify-center items-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-[2rem] w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-300">
        <h3 className="text-2xl font-bold text-slate-800 mb-6">
          {editingId ? 'Edit Data Penghuni' : 'Tambah Penghuni Baru'}
        </h3>
        
        <form onSubmit={onSubmit} className="space-y-5">
          {/* Nama Lengkap */}
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nama Lengkap</label>
            <input 
              required 
              type="text" 
              className="w-full bg-slate-50 border-none p-3.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" 
              value={formData.full_name} 
              onChange={e => setFormData({...formData, full_name: e.target.value})} 
            />
          </div>

          {/* Status & Menikah */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</label>
              <select 
                className="w-full bg-slate-50 border-none p-3.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer font-medium" 
                value={formData.resident_status} 
                onChange={e => setFormData({...formData, resident_status: e.target.value})}
              >
                <option value="permanent">Tetap</option>
                <option value="contract">Kontrak</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Menikah?</label>
              <select 
                className="w-full bg-slate-50 border-none p-3.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer font-medium" 
                value={formData.is_married} 
                onChange={e => setFormData({...formData, is_married: e.target.value})}
              >
                <option value="0">Belum</option>
                <option value="1">Sudah</option>
              </select>
            </div>
          </div>

          {/* No Handphone */}
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No. Handphone</label>
            <input 
              required 
              type="text" 
              className="w-full bg-slate-50 border-none p-3.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-medium" 
              value={formData.phone_number} 
              onChange={e => setFormData({...formData, phone_number: e.target.value})} 
            />
          </div>

          {/* Foto KTP */}
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Camera size={14}/> Foto KTP {editingId && <span className="lowercase text-slate-400 font-normal">(Opsional)</span>}
            </label>
            <input 
              type="file" 
              accept="image/*" 
              className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-black file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer" 
              onChange={e => setFormData({...formData, ktp_photo: e.target.files[0]})} 
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button 
              type="button" 
              onClick={onClose} 
              className="flex-1 px-4 py-3.5 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition cursor-pointer"
            >
              Batal
            </button>
            <button 
              type="submit" 
              className="flex-1 px-4 py-3.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition cursor-pointer shadow-lg shadow-blue-100"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResidentModal;