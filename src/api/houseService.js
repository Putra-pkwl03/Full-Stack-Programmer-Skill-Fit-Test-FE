import api from './axios';

export const getHouses = () => api.get('/houses');

export const createHouse = (data) => api.post('/houses', data);


export const updateHouse = (houseId, data) => api.put(`/houses/${houseId}`, data);

// Fungsi untuk menempatkan penghuni ke rumah (Kriteria 2b)
export const occupyHouse = (houseId, data) => api.post(`/houses/${houseId}/occupy`, data);

// Fungsi untuk melihat history rumah (Kriteria 2d)
export const getHouseHistory = (houseId) => api.get(`/houses/${houseId}/history`);