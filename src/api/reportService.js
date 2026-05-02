import api from './axios';

// Untuk Dashboard (Grafik)
export const getFinancialSummary = async (year = 2026) => {
    const response = await api.get(`/reports/summary?year=${year}`);
    return response.data;
};


export const getMonthlyDetail = async (month, year) => {
    const response = await api.get(`/reports/monthly?month=${month}&year=${year}`);
    return response.data;
};