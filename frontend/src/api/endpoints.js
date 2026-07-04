import api from './client';

// Auth
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);
export const logoutUser = () => api.post('/auth/logout');
export const getMe = () => api.get('/auth/me');
export const updateMe = (data) => api.patch('/auth/me', data);

// Properties
export const getProperties = (params) => api.get('/properties', { params });
export const getFeaturedProperties = () => api.get('/properties/featured');
export const getProperty = (idOrSlug) => api.get(`/properties/${idOrSlug}`);
export const createProperty = (data) => api.post('/properties', data);
export const updateProperty = (id, data) => api.patch(`/properties/${id}`, data);
export const deleteProperty = (id) => api.delete(`/properties/${id}`);
export const getAgentListings = (agentId) => api.get(`/properties/agent/${agentId}`);
export const toggleFavorite = (id) => api.post(`/properties/${id}/favorite`);
export const getMyFavorites = () => api.get('/properties/me/favorites');

// Reviews
export const getPropertyReviews = (propertyId) => api.get(`/properties/${propertyId}/reviews`);
export const createReview = (propertyId, data) => api.post(`/properties/${propertyId}/reviews`, data);

// Inquiries
export const createInquiry = (data) => api.post('/inquiries', data);
export const getMyInquiries = () => api.get('/inquiries/me');
export const getReceivedInquiries = (params) => api.get('/inquiries/received', { params });
export const updateInquiry = (id, data) => api.patch(`/inquiries/${id}`, data);

// Admin - Users
export const getAllUsers = () => api.get('/users');
export const updateUserRole = (id, role) => api.patch(`/users/${id}/role`, { role });
export const deactivateUser = (id) => api.patch(`/users/${id}/deactivate`);