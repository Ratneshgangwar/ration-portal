import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth APIs
export const authAPI = {
    login: (rationCardNumber, password) => api.post('/auth/login', { rationCardNumber, password }),
    register: (userData) => api.post('/auth/register', userData),
    verifyOTP: (mobileNumber, otp, userId) => api.post('/auth/verify-otp', { mobileNumber, otp, userId }),
    logout: () => api.post('/auth/logout'),
};

// Ration APIs
export const rationAPI = {
    getDashboard: () => api.get('/ration/dashboard'),
    generateOTP: (rationCardNumber) => api.post('/ration/generate-otp', { rationCardNumber }),
    verifyOTP: (rationCardNumber, otp) => api.post('/ration/verify-otp', { rationCardNumber, otp }),
    collectRation: (data) => api.post('/ration/collect', data),
    getQRCode: (rationCardNumber) => api.get(`/ration/qr/${rationCardNumber}`),
};

// Beneficiary APIs
export const beneficiaryAPI = {
    getAll: () => api.get('/beneficiaries'),
    getById: (id) => api.get(`/beneficiaries/${id}`),
    add: (data) => api.post('/beneficiaries', data),
    update: (id, data) => api.put(`/beneficiaries/${id}`, data),
    delete: (id) => api.delete(`/beneficiaries/${id}`),
};

// Transaction APIs
export const transactionAPI = {
    getAll: () => api.get('/transactions'),
    getByRationCard: (rationCardNumber) => api.get(`/transactions/${rationCardNumber}`),
};

export default api;