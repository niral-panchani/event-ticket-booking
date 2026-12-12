
import API from './axios';

export const getMyBookingsAPI = async () => {
  const response = await API.get('/bookings/my');
  return response.data;
};

export const cancelBookingAPI = async (bookingId) => {
  const response = await API.patch(`/bookings/${bookingId}/cancel`);
  return response.data;
};
