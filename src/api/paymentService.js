import api from './axios';

export const createPayment = (data) => api.post('/payments', data);

// Helper untuk mengambil daftar rumah yang berstatus 'occupied' saja
export const getOccupiedHouses = async () => {
    const res = await api.get('/houses');
    return res.data.data.filter(h => h.status === 'occupied');
};