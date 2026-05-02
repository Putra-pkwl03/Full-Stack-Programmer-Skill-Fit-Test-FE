
---

## Full-Stack Programmer Skill Fit Test - Interface Manajemen Iuran Perumahan Elite.

Aplikasi Frontend ini berfungsi sebagai dashboard administratif bagi Ketua RT untuk mengelola data warga, rumah, dan transaksi keuangan secara real-time. Dibangun dengan fokus pada kecepatan performa dan antarmuka yang intuitif.

---

## Mengapa Menggunakan Vite?
Untuk proyek ini, saya memilih **Vite** sebagai *build tool* utama dibandingkan Create React App (CRA) karena beberapa alasan teknis:
1. **Kecepatan Development:** Vite menggunakan *Native ESM* sehingga proses *cold start* server jauh lebih cepat tanpa peduli seberapa besar ukuran proyek.
2. **Hot Module Replacement (HMR):** Proses update tampilan saat kode diubah terjadi secara instan (near-instant), meningkatkan produktivitas saat slicing UI.
3. **Optimized Build:** Vite menggunakan *Rollup* untuk bundling akhir yang menghasilkan aset statis sangat optimal untuk produksi.

---

## Teknologi Utama
*   **Core:** React.js (Vite)
*   **Routing:** React Router DOM v6
*   **HTTP Client:** Axios (dengan Base URL tersentralisasi)
*   **Styling:** Tailwind CSS
*   **Icons:** Lucide React
*   **Charts:** Recharts (untuk visualisasi saldo tahunan)

---

## Struktur Proyek
Aplikasi ini menggunakan struktur folder yang modular untuk memudahkan *maintenance* kode:

```text
src/
├── api/             # Konfigurasi Axios & Service API (Sentralisasi request)
├── components/      # Komponen UI reusable per modul
├── pages/           # Komponen halaman utama (Dashboard, Residents, dll)
├── App.jsx          # Entry point routing aplikasi
└── main.jsx         # Inisialisasi React & CSS
```

---

## Langkah Instalasi

Pastikan **Backend Laravel** Anda sudah berjalan sebelum menjalankan aplikasi ini.

### 1. Clone & Masuk ke Direktori
```bash
git clone https://github.com/Putra-pkwl03/Full-Stack-Programmer-Skill-Fit-Test-FE.git
cd frontend-repo-name
```

### 2. Install Dependency
```bash
npm install
```

### 3. Konfigurasi Environment
Buat file `.env` di root folder aplikasi dan arahkan ke URL API Laravel Anda:
```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

### 4. Jalankan Aplikasi
```bash
npm run dev
```
Aplikasi akan berjalan pada alamat default: `http://localhost:5173`

perhatian: jika tailwind tidak terhubung silahkan lakukan konfigurasi pada file vite.config seperti pada code dibawah ini.
```bash
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), 
  ],
})
```
---

## Dokumentasi Fitur (Screenshots)

Berikut adalah hasil implementasi fitur berdasarkan kriteria studi kasus: Tampilan aplikasi sudah sepenuhnya responsif dan mobile-friendly untuk berbagai ukuran layar.

### 1. Dashboard & Statistik Utama
Menampilkan ringkasan jumlah rumah dihuni vs kosong serta saldo kas saat ini.
> **![alt text](image.png)**

### 2. Manajemen Penghuni & Rumah
Daftar warga lengkap dengan status kontrak/tetap dan status huni unit rumah.
> **![alt text](image-1.png)**
> **![alt text](image-9.png)**
> **![alt text](image-6.png)**
> **![alt text](image-7.png)**
> **![alt text](image-8.png)**


### 3. Input Pembayaran Iuran
Formulir input pembayaran satpam dan kebersihan (mendukung pembayaran tahunan).
> **![alt text](image-2.png)**

### 4. Laporan Grafik Tahunan
Visualisasi pemasukan dan pengeluaran selama 1 tahun menggunakan Recharts.
> **![alt text](image-4.png)**

### 5. Detail Pengeluaran Bulanan
Tabel rincian arus kas keluar untuk operasional RT (Gaji satpam, listrik, dll).
> **![alt text](image-5.png)**

---

##  Integrasi API
Aplikasi ini berkomunikasi dengan backend melalui **Axios Service Layer**. Semua request diarahkan melalui `src/api/axios.js` untuk memastikan pengelolaan *headers* dan *error handling* yang konsisten di seluruh aplikasi.

---

**Catatan:** Untuk fitur upload Foto KTP, pastikan folder `storage` pada backend sudah di-link agar gambar dapat ditampilkan dengan benar di sisi client.