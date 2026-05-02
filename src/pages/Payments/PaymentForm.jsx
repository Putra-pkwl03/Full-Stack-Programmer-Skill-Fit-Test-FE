import { useEffect, useState } from 'react';
import { getOccupiedHouses, createPayment } from '../../api/paymentService';
import { getMonthlyDetail } from '../../api/reportService'; 
import { CreditCard, Filter, Download, Plus } from 'lucide-react';
import PaymentLogger from '../../components/Payments/PaymentLogger'; 
import StatusTracker from '../../components/Payments/StatusTracker'; 
import Swal from 'sweetalert2'; // Import SweetAlert2

const PaymentPage = () => {
  const [houses, setHouses] = useState([]);
  const [payments, setPayments] = useState([]); 
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    house_id: '',
    payment_type: 'kebersihan',
    amount: 15000,
    month: new Date().getMonth() + 1,
    year: 2026,
    is_yearly: false
  });

  useEffect(() => { 
    loadHouses(); 
    loadPayments();
  }, []);

  const loadHouses = async () => {
    try {
      const data = await getOccupiedHouses();
      setHouses(data);
    } catch (err) { 
      console.error("Gagal memuat data rumah"); 
    }
  };

  const loadPayments = async () => {
    try {
      const response = await getMonthlyDetail(formData.month, formData.year);
      const formattedData = response.data.details.incomes.map(item => ({
        name: item.occupant.resident.full_name,
        unit: item.occupant.house.house_number,
        amount: parseFloat(item.amount),
        status: 'PAID'
      }));
      setPayments(formattedData);
    } catch (err) {
      console.error("Gagal memuat data laporan bulanan", err);
    }
  };

  useEffect(() => {
    updateAmount(formData.payment_type, formData.is_yearly);
  }, [formData.is_yearly]);

  const updateAmount = (type, yearlyMode) => {
    let baseAmount = type === 'kebersihan' ? 15000 : 100000;
    const finalAmount = yearlyMode ? baseAmount * 12 : baseAmount;
    setFormData(prev => ({ ...prev, payment_type: type, amount: finalAmount }));
  };

  const handleTypeChange = (type) => {
    updateAmount(type, formData.is_yearly);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. Konfirmasi (Tetap di tengah agar user fokus)
    const result = await Swal.fire({
      title: 'Simpan Pembayaran?',
      text: "Pastikan data sudah benar sebelum disimpan.",
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Ya, Simpan',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#2563eb',
      customClass: { popup: 'rounded-[2rem]' }
    });

    if (!result.isConfirmed) return;

    setLoading(true);
    try {
      const payload = {
        house_occupant_id: formData.house_id, 
        type: formData.payment_type === 'kebersihan' ? 'trash' : 'security',
        amount: formData.payment_type === 'kebersihan' ? 15000 : 100000, 
        payment_date: formData.payment_date || new Date().toISOString().split('T')[0],
        period_month_start: formData.month,
        period_year: formData.year,
        number_of_months: formData.is_yearly ? 12 : 1 
      };

      await createPayment(payload);

      // 2. Notifikasi Sukses (Toast di Kanan Atas)
      Swal.fire({
        icon: 'success',
        title: 'Pembayaran Berhasil!',
        text: 'Data telah dicatat ke sistem.',
        toast: true,               
        position: 'top-end',       
        showConfirmButton: false,   
        timer: 3000,                
        timerProgressBar: true,     
      });

      setFormData({ ...formData, house_id: '' });
      loadPayments(); 
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Gagal Simpan!',
        text: err.response?.data?.message || "Terjadi kesalahan",
        toast: true,
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      {/* 1. Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <p className="lg:text-3xl text-xl font-bold text-gray-600">Manajemen Pembayaran</p>
          <p className="text-slate-400 lg:text-lg text-sm font-medium">Lacak dan catat iuran warga perumahan secara efisien.</p>
        </div>
        <div className="bg-slate-100 p-1 rounded-2xl flex gap-1 shadow-inner">
          <button 
            className={`px-6 py-2 rounded-xl font-bold text-sm transition-all ${!formData.is_yearly ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`} 
            onClick={() => setFormData({...formData, is_yearly: false})}
          >
            Bulanan
          </button>
          <button 
            className={`px-6 py-2 rounded-xl font-bold text-sm transition-all ${formData.is_yearly ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`} 
            onClick={() => setFormData({...formData, is_yearly: true})}
          >
            Tahunan
          </button>
        </div>
      </div>

      {/* 2. Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5">
          <PaymentLogger 
            houses={houses} 
            formData={formData} 
            setFormData={setFormData} 
            onSubmit={handleSubmit}
            loading={loading}
            handleTypeChange={handleTypeChange}
          />
        </div>

        <div className="lg:col-span-7">
          <StatusTracker payments={payments} />
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;