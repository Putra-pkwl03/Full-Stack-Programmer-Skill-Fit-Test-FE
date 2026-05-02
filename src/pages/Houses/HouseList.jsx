import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import {
  getHouses,
  occupyHouse,
  createHouse,
  updateHouse,
  getHouseHistory,
} from "../../api/houseService";
import { getResidents } from "../../api/residentService";
import {
  Search,
  Filter,
  Plus,
  UserPlus,
  Edit3,
  History,
  ChevronDown,
  ChevronUp,
  CreditCard,
  User,
} from "lucide-react";
import OccupyModal from "../../components/Houses/OccupyModal";
import HouseStats from "../../components/Houses/HouseStats";
import AddHouseModal from "../../components/Houses/AddHouseModal";
import EditHouseModal from "../../components/Houses/EditHouseModal";
import PaymentHistoryModal from "../../components/Houses/PaymentHistoryModal";

const HouseList = () => {
  const [houses, setHouses] = useState([]);
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(10);

  // State untuk Expand Row
  const [expandedHouseId, setExpandedHouseId] = useState(null);
  const [historyData, setHistoryData] = useState(null);
  const [historyLoading, setHistoryLoading] = useState(false);

  // --- State Modals ---
  const [showOccupyModal, setShowOccupyModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedHouse, setSelectedHouse] = useState(null);

  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedHistoryData, setSelectedHistoryData] = useState([]);

  const [occupyData, setOccupyData] = useState({
    resident_id: "",
    start_date: new Date().toISOString().split("T")[0],
  });
  const [newHouseData, setNewHouseData] = useState({
    house_number: "",
    status: "vacant",
  });
  const [editHouseData, setEditHouseData] = useState({
    house_number: "",
    status: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  // Di dalam function loadData
  const loadData = async () => {
    setLoading(true);
    try {
      const [resHouses, resResidents] = await Promise.all([
        getHouses(),
        getResidents(1, "", true),
      ]);

      setHouses(resHouses.data.data || []);
      const residentArray =
        resResidents.data.data.data || resResidents.data.data || [];
      setResidents(residentArray);
    } catch (e) {
      console.error(e);
      Swal.fire("Error", "Gagal mengambil data", "error");
    }
    setLoading(false);
  };

  const toggleHistory = async (house) => {
    if (expandedHouseId === house.id) {
      setExpandedHouseId(null);
      setHistoryData(null);
      return;
    }

    setExpandedHouseId(house.id);
    setHistoryLoading(true);
    try {
      const res = await getHouseHistory(house.id);
      setHistoryData(res.data);
    } catch (e) {
      Swal.fire("Error", "Gagal memuat riwayat", "error");
      setExpandedHouseId(null);
    }
    setHistoryLoading(false);
  };

  // Cari variabel ini dan modifikasi
  const filteredHouses = houses
    .filter((h) =>
      h.house_number.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .slice(0, visibleCount);

  // Cari variabel ini dan modifikasi
  const filteredResults = houses.filter((h) =>
    h.house_number.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const displayedHouses = filteredResults.slice(0, visibleCount);

  const handleOccupySubmit = async (e) => {
    if (e) e.preventDefault();

    try {
      // 1. Kirim data ke API
      await occupyHouse(selectedHouse.id, occupyData);

      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: "Penghuni telah ditetapkan ke unit.",
        toast: true,
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });

      // 3. Tutup modal & Reset form huni
      setShowOccupyModal(false);
      setOccupyData({
        resident_id: "",
        start_date: new Date().toISOString().split("T")[0],
      });

      loadData();
    } catch (error) {
      console.error(error);

      // Notifikasi error juga menggunakan gaya Toast
      Swal.fire({
        icon: "error",
        title: "Gagal!",
        text: "Gagal menetapkan penghuni.",
        toast: true,
        showConfirmButton: false,
        timer: 3000,
      });
    }
  };

  // Handle Tambah Rumah Baru
  const handleAddSubmit = async (e) => {
    if (e) e.preventDefault();
    try {
      await createHouse(newHouseData);

      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: "Unit rumah baru telah ditambahkan.",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });

      setShowAddModal(false);
      setNewHouseData({ house_number: "", status: "vacant" });
      loadData();
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Gagal!",
        text: error.response?.data?.message || "Gagal menambahkan data rumah.",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
      });
    }
  };

  // Handle Update Rumah
  const handleEditSubmit = async (e) => {
    if (e) e.preventDefault();
    try {
      await updateHouse(selectedHouse.id, editHouseData);

      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: "Informasi unit telah diperbarui.",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });

      setShowEditModal(false);
      loadData();
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Gagal!",
        text: "Gagal memperbarui data rumah.",
        toast: true,
        showConfirmButton: false,
        timer: 3000,
      });
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      {/* Header & Stats */}
      <div className="flex justify-between items-center">
        <p className="lg:text-3xl text-xl font-bold text-gray-700">Manajemen Properti</p>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100"
        >
          <Plus size={18} /> Unit Baru
        </button>
      </div>

      <HouseStats houses={houses} />

      {/* Search Bar */}
      <div className="max-w-md relative">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          size={18}
        />
        <input
          type="text"
          placeholder="Cari nomor rumah..."
          className="w-full pl-11 pr-4 py-3 bg-white border border-slate-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center w-16">
                Histori
              </th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                No. Rumah
              </th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Status
              </th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Penghuni Aktif
              </th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredHouses.map((house) => (
              <>
                <tr
                  key={house.id}
                  className={`${expandedHouseId === house.id ? "bg-blue-50/30" : "hover:bg-slate-50/50"} transition-colors`}
                >
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => toggleHistory(house)}
                      className={`p-2 rounded-lg transition-all ${expandedHouseId === house.id ? "bg-blue-600 text-white shadow-md" : "text-slate-400 hover:bg-slate-100"}`}
                    >
                      {expandedHouseId === house.id ? (
                        <ChevronUp size={18} />
                      ) : (
                        <History size={18} />
                      )}
                    </button>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-700">
                    {house.house_number}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${house.status === "occupied" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}
                    >
                      {house.status === "occupied" ? "Terisi" : "Kosong"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 font-medium">
                    {house.current_occupant?.resident?.full_name || "-"}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {house.status === "vacant" && (
                        <button
                          onClick={() => {
                            setSelectedHouse(house);
                            setShowOccupyModal(true);
                          }}
                          className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition"
                          title="Set Hunian"
                        >
                          <UserPlus size={18} />
                        </button>
                      )}
                      <button
                        onClick={() => {
                          setSelectedHouse(house);
                          setEditHouseData({
                            house_number: house.house_number,
                            status: house.status,
                          });
                          setShowEditModal(true);
                        }}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        title="Edit"
                      >
                        <Edit3 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>

                {/* EXPANDABLE AREA */}
                {expandedHouseId === house.id && (
                  <tr className="bg-slate-50/50">
                    <td
                      colSpan="5"
                      className="px-6 py-8 border-b border-slate-200"
                    >
                      {historyLoading ? (
                        <div className="flex justify-center items-center py-10 gap-3 text-blue-600">
                          <div className="w-6 h-6 border-4 border-current border-t-transparent rounded-full animate-spin"></div>
                          <span className="font-black text-xs uppercase tracking-widest">
                            Sinkronisasi Data...
                          </span>
                        </div>
                      ) : (
                        <div className="max-w-6xl mx-auto animate-in fade-in zoom-in-95 duration-300">
                          <div className="bg-slate-50 rounded-[2.5rem] border border-slate-200 shadow-md shadow-slate-100/50 overflow-hidden">
                            <div className="grid grid-cols-1 lg:grid-cols-12">
                              {/* Sisi Kiri: Riwayat Penghuni */}
                              <div className="lg:col-span-4 bg-slate-50/80 p-8 border-r border-slate-100">
                                <div className="flex items-center gap-3 mb-6">
                                  <div className="p-2 bg-blue-600 rounded-lg text-white">
                                    <User size={18} />
                                  </div>
                                  <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">
                                    Detail Hunian
                                  </h4>
                                </div>
                                <div className="space-y-4">
                                  {historyData?.history.map((h, i) => (
                                    <div
                                      key={i}
                                      className={`relative pl-6 pb-2 ${i !== historyData.history.length - 1 ? "border-l-2 border-slate-200" : ""}`}
                                    >
                                      <div
                                        className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-4 border-white shadow-sm ${h.periode_selesai === "Masih Menghuni" ? "bg-emerald-500" : "bg-slate-300"}`}
                                      ></div>
                                      <p className="text-sm font-bold text-slate-800 leading-none">
                                        {h.nama_penghuni}
                                      </p>
                                      <p className="text-[10px] font-black text-slate-400 uppercase mt-1 tracking-tighter">
                                        {h.periode_mulai} — {h.periode_selesai}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Sisi Kanan: Transaksi (Tampilan 5 Terakhir) */}
                              <div className="lg:col-span-8 p-8">
                                <div className="flex items-center justify-between mb-6">
                                  <div className="flex items-center gap-3">
                                    <div className="p-2 bg-emerald-500 rounded-lg text-white">
                                      <CreditCard size={18} />
                                    </div>
                                    <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">
                                      Log Keuangan Terakhir
                                    </h4>
                                  </div>
                                  {/* TOMBOL AKTIF DISINI */}
                                  <button
                                    onClick={() => {
                                      setSelectedHistoryData(
                                        historyData?.history[0]
                                          ?.daftar_pembayaran || [],
                                      );
                                      setShowHistoryModal(true);
                                    }}
                                    className="text-[10px] font-black text-blue-600 uppercase bg-blue-50 px-4 py-2 rounded-full hover:bg-blue-100 transition"
                                  >
                                    Lihat Semua
                                  </button>
                                </div>

                                <div className="overflow-hidden rounded-2xl border border-slate-100 text-xs">
                                  <table className="w-full">
                                    <thead className="bg-slate-50">
                                      <tr>
                                        <th className="text-[10px] px-4 py-3 font-black text-slate-400 uppercase text-left">
                                          Layanan
                                        </th>
                                        <th className="text-[10px] px-4 py-3 font-black text-slate-400 uppercase text-left">
                                          Periode
                                        </th>
                                        <th className="text-[10px] px-4 py-3 font-black text-slate-400 uppercase text-left">
                                          Nominal
                                        </th>
                                        <th className="text-[10px] px-4 py-3 font-black text-slate-400 uppercase text-right">
                                          Status
                                        </th>
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                      {historyData?.history[0]?.daftar_pembayaran
                                        ?.slice(0, 5)
                                        .map((p, i) => (
                                          <tr
                                            key={i}
                                            className="hover:bg-slate-50/50"
                                          >
                                            <td className="text-[10px] px-4 py-3 font-bold text-slate-700 uppercase">
                                              {p.jenis === "trash"
                                                ? "Sampah"
                                                : "Satpam"}
                                            </td>
                                            <td className="px-4 py-3 text-slate-500">
                                              {p.bulan}/{p.tahun}
                                            </td>
                                            <td className="px-4 py-3 font-black text-slate-900 text-[10px]">
                                              Rp{" "}
                                              {parseInt(
                                                p.jumlah || p.nominal || 0,
                                              ).toLocaleString("id-ID")}
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                              <span className="px-2 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[9px] font-black uppercase">
                                                Lunas
                                              </span>
                                            </td>
                                          </tr>
                                        ))}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
        {/* Tombol Navigasi Pagination Dinamis */}
        <div className="flex justify-center md:justify-end gap-4 mt-8 px-6 pb-6">
          {visibleCount > 10 && (
            <button
              onClick={() => setVisibleCount(10)}
              className="group flex items-center gap-2 text-slate-500 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:text-red-500 transition-all active:scale-95"
            >
              <ChevronUp
                size={16}
                className="group-hover:-translate-y-1 transition-transform"
              />
              Lihat Lebih Sedikit
            </button>
          )}
          {filteredResults.length > visibleCount && (
            <button
              onClick={() => setVisibleCount((prev) => prev + 10)}
              className="group flex items-center gap-2 text-blue-600 bg-blue-50 px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-100 transition-all shadow-lg shadow-blue-100/50 active:scale-95"
            >
              Lihat Lebih Banyak
              <ChevronDown
                size={16}
                className="group-hover:translate-y-1 transition-transform"
              />
            </button>
          )}
        </div>
      </div>

      {/* Modals */}
      <AddHouseModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        formData={newHouseData}
        setFormData={setNewHouseData}
        onSubmit={handleAddSubmit}
      />

      <EditHouseModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        formData={editHouseData}
        setFormData={setEditHouseData}
        onSubmit={handleEditSubmit}
      />

      <OccupyModal
        isOpen={showOccupyModal}
        onClose={() => setShowOccupyModal(false)}
        selectedHouse={selectedHouse}
        residents={residents}
        occupyData={occupyData}
        setOccupyData={setOccupyData}
        onSubmit={handleOccupySubmit}
      />

      <PaymentHistoryModal
        isOpen={showHistoryModal}
        onClose={() => setShowHistoryModal(false)}
        data={selectedHistoryData}
      />
    </div>
  );
};

export default HouseList;
