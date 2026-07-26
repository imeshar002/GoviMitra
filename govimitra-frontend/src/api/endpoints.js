import api from './client';


export const authApi = {
    loginUser: (data) => api.post('/auth/login', data),
    registerFarmer: (data) => api.post('/auth/register-farmer', data),
    registerBuyer: (data) => api.post('/auth/register-buyer', data),
    verifyBuyer: (buyerId) => api.put(`/auth/verify-buyer/${buyerId}`),
    getUnverifiedBuyers: () => api.get('/auth/unverified-buyers'),
};


export const marketApi = {
    getPreHarvestCrops: () => api.get('/market/crops'),
    getHarvestedCrops: () => api.get('/market/crops/harvested'),
    getFlashSaleCrops: () => api.get('/market/crops/flash'),
    getCropsForFarmer: (farmerId) => api.get(`/market/crops/farmer/${farmerId}`),
    addCrop: (data) => api.post('/market/add', data),
    markHarvested: (id, farmerId) => api.put(`/market/harvest/${id}?farmerId=${farmerId}`),
    getRescuePrice: (id) => api.get(`/market/price/${id}`),
};


export const contractApi = {
    getForFarmer: (farmerId) => api.get(`/contracts/farmer/${farmerId}`),
    getForBuyer: (buyerId) => api.get(`/contracts/buyer/${buyerId}`),
    create: (data) => api.post('/contracts/create', data),
    sign: (id) => api.put(`/contracts/sign/${id}`),
    confirmDelivery: (id) => api.put(`/contracts/confirm-delivery/${id}`),
    triggerForceMajeure: (id) => api.put(`/contracts/force-majeure/${id}`),
};


export const insuranceApi = {
    getClaim: (contractId) => api.get(`/insurance/claim/${contractId}`),
};


export const pestApi = {
    report: (data) => api.post('/pest/report', data),
    getByDivision: (gnCode) => api.get(`/pest/division/${gnCode}`),
    resolve: (id) => api.put(`/pest/resolve/${id}`),
};


export const sensorApi = {
    getAllLatest: () => api.get('/sensor/all'),
    getByDivision: (gnCode) => api.get(`/sensor/division/${gnCode}`),
    recordReading: (data) => api.post('/sensor/reading', data),
};


export const profileApi = {
    getFarmerProfile: (id) => api.get(`/profile/farmer/${id}`),
    getBuyerProfile: (id) => api.get(`/profile/buyer/${id}`),
};


export const notificationApi = {
    getForUser: (userId) => api.get(`/notifications/user/${userId}`),
    getUnreadCount: (userId) => api.get(`/notifications/unread-count/${userId}`),
    markRead: (id) => api.put(`/notifications/read/${id}`),
    markAllRead: (userId) => api.put(`/notifications/read-all/${userId}`),
};


export const ratingApi = {
    submit: (data) => api.post('/ratings/submit', data),
    getRatingsForUser: (userId) => api.get(`/ratings/user/${userId}`),
    getAverage: (userId) => api.get(`/ratings/average/${userId}`),
};
