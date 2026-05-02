import api, { apiMultipart } from './axios';

// Tambahkan parameter page dengan default 1
export const getResidents = (page = 1, search = '', all = false) => {
    return api.get(`/residents?page=${page}&search=${search}${all ? '&all=true' : ''}`);
};
export const createResident = (formData) => apiMultipart.post('/residents', formData);

// Laravel Trick: Gunakan POST dengan _method: PUT untuk multipart data
export const updateResident = (id, formData) => {
    formData.append('_method', 'PUT');
    return apiMultipart.post(`/residents/${id}`, formData);
};

export const deleteResident = (id) => api.delete(`/residents/${id}`);