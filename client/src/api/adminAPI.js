
import API from './axios';

// Get dashboard statistics
export const getAdminStatsAPI = async () => {
  const response = await API.get('/admin/stats');
  return response.data;
};

// Get all bookings (Admin)
export const getAllBookingsAPI = async () => {
  const response = await API.get('/bookings');
  return response.data;
};
