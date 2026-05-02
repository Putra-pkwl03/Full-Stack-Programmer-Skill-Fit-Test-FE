import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Import Komponen Asli
import Dashboard from './pages/Dashboard/Dashboard';
import ResidentList from './pages/Residents/ResidentList'; 
import HouseList from './pages/Houses/HouseList';
import PaymentForm from './pages/Payments/PaymentForm';
import Reports from './pages/Reports/Reports'; 
import Expanse from './pages/Expanse/Expanse';

// Placeholder Terakhir
const Settings = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold">System Settings</h1>
    <p className="text-gray-500">Konfigurasi tarif iuran dan profil admin.</p>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="residents" element={<ResidentList />} />
          <Route path="houses" element={<HouseList />} />
          <Route path="payments" element={<PaymentForm />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          <Route path="expanses" element={<Expanse />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;