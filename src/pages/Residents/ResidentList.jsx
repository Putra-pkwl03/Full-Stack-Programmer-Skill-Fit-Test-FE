import { useEffect, useState } from 'react';
import { getResidents, createResident, updateResident } from '../../api/residentService';
import { Plus, Edit, ChevronLeft, ChevronRight, Search, Eye } from 'lucide-react';
import Swal from 'sweetalert2'; 
import ResidentModal from '../../components/Residents/ResidentModal'; 

// Fungsi Helper untuk URL Gambar (di luar komponen agar lebih bersih)
const getStorageUrl = (path) => {
  if (!path) return 'https://via.placeholder.com/150'; 
  const baseUrl = "http://localhost:8000/storage"; // Sesuaikan dengan URL backend kamu
  return `${baseUrl}/${path}`;
};

const ResidentList = () => {
  const [residents, setResidents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    full_name: '',
    phone_number: '',
    resident_status: 'permanent',
    is_married: '0',
    ktp_photo: null
  });

  useEffect(() => { 
    loadResidents(); 
  }, []);

const loadResidents = async (page = 1, search = '') => {
  setLoading(true);
  try {
    const res = await getResidents(page, search); 
    setResidents(res.data.data); 
    setPagination(res.data);   
  } catch (error) {
    console.error("Gagal memuat data", error);
  } finally {
    setLoading(false);
  }
};

  // Fungsi Preview KTP dengan SweetAlert2
  const handlePreviewKtp = (photoName) => {
    if (!photoName) return;
    
    Swal.fire({
      title: 'Dokumen KTP',
      imageUrl: getStorageUrl(photoName),
      imageAlt: 'Foto KTP Penghuni',
      showCloseButton: true,
      showConfirmButton: false,
      width: 'auto',
      customClass: {
        image: 'rounded-2xl shadow-xl max-h-[80vh] object-contain'
      }
    });
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    loadResidents(1, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      if (formData[key] !== null) data.append(key, formData[key]);
    });

    try {
      if (editingId) {
        await updateResident(editingId, data);
      } else {
        await createResident(data);
      }
      
      Swal.fire({
        icon: 'success',
        title: 'Berhasil!',
        text: editingId ? 'Data telah diperbarui.' : 'Penghuni telah terdaftar.',
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
      });

      setShowModal(false);
      resetForm();
      loadResidents(pagination.current_page, searchTerm);
    } catch (error) {
      Swal.fire({ icon: 'error', title: 'Gagal', text: 'Periksa kembali inputan Anda.' });
    }
  };

  const resetForm = () => {
    setFormData({ full_name: '', phone_number: '', resident_status: 'permanent', is_married: '0', ktp_photo: null });
    setEditingId(null);
  };

  const handleEdit = (resident) => {
    setEditingId(resident.id);
    setFormData({
      full_name: resident.full_name,
      phone_number: resident.phone_number,
      resident_status: resident.resident_status,
      is_married: resident.is_married.toString(),
      ktp_photo: null 
    });
    setShowModal(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <div>
           <p className="lg:text-3xl text-xl font-bold text-gray-600">Data Penghuni</p>
           <p className="text-slate-400 lg:text-lg  text-sm font-medium">Total: {pagination.total || 0} orang</p>
        </div>
        <button 
          onClick={() => { resetForm(); setShowModal(true); }}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-200 cursor-pointer"
        >
          <Plus size={18} /> Tambah Penghuni
        </button>
      </div>

      {/* Search Bar */}
      <div className="max-w-md relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Cari nama penghuni..." 
          className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium"
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="p-4 font-bold text-slate-500 uppercase text-xs tracking-wider">Nama Lengkap</th>
                <th className="p-4 font-bold text-slate-500 uppercase text-xs tracking-wider">No HP</th>
                <th className="p-4 font-bold text-slate-500 uppercase text-xs tracking-wider text-center">KTP</th>
                <th className="p-4 font-bold text-slate-500 uppercase text-xs tracking-wider">Nikah</th>
                <th className="p-4 font-bold text-slate-500 uppercase text-xs tracking-wider">Status</th>
                <th className="p-4 font-bold text-slate-500 uppercase text-xs tracking-wider text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className={`${loading ? 'opacity-40' : ''} transition-opacity`}>
              {residents.length > 0 ? (
                residents.map((r) => (
                  <tr key={r.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition">
                    <td className="p-4 text-[16px] font-semibold text-slate-700">{r.full_name}</td>
                    <td className="p-4 text-[16px] text-slate-600">{r.phone_number}</td>
                    
                    {/* Kolom Preview KTP */}
                    <td className="p-4 text-center">
                      {r.ktp_photo ? (
                        <button 
                          onClick={() => handlePreviewKtp(r.ktp_photo)}
                          className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer"
                          title="Lihat KTP"
                        >
                          <Eye size={18}/>
                        </button>
                      ) : (
                        <span className="text-xs text-slate-300 italic">No File</span>
                      )}
                    </td>

                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black ${r.is_married ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        {r.is_married ? 'SUDAH' : 'BELUM'}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black ${r.resident_status === 'permanent' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        {r.resident_status === 'permanent' ? 'TETAP' : 'KONTRAK'}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <button onClick={() => handleEdit(r)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg cursor-pointer transition">
                        <Edit size={18}/>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="p-16 text-center text-slate-400 italic">Data penghuni tidak ditemukan.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="p-4 border-t border-slate-50 flex justify-between items-center bg-slate-50/30 text-xs font-bold text-slate-600 uppercase tracking-widest">
          <p>Hal {pagination.current_page || 1} dari {pagination.last_page || 1}</p>
          <div className="flex gap-2">
            <button 
              disabled={pagination.current_page === 1 || loading} 
              onClick={() => loadResidents(pagination.current_page - 1, searchTerm)} 
              className="p-2 bg-blue-500 text-white border border-slate-200 rounded-lg disabled:opacity-30 hover:bg-blue-600 transition cursor-pointer"
            >
              <ChevronLeft size={16}/>
            </button>
            <button 
              disabled={pagination.current_page === pagination.last_page || loading} 
              onClick={() => loadResidents(pagination.current_page + 1, searchTerm)} 
              className="p-2 bg-blue-500 text-white border border-slate-200 rounded-lg disabled:opacity-30 hover:bg-blue-600 transition cursor-pointer"
            >
              <ChevronRight size={16}/>
            </button>
          </div>
        </div>
      </div>

      {/* Modal Form */}
      <ResidentModal 
        show={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleSubmit}
        editingId={editingId}
        formData={formData}
        setFormData={setFormData}
      />
    </div>
  );
};

export default ResidentList;