
import API from './axios';

// Get all events
export const getEventsAPI = async (params = {}) => {
  const response = await API.get('/events', { params });
  return response.data;
};

// Get a single event
export const getEventByIdAPI = async (id) => {
  const response = await API.get(`/events/${id}`);
  return response.data;
};

// Create an event (Admin)
export const createEventAPI = async (eventData) => {
  const response = await API.post('/events', eventData);
  return response.data;
};

// Update an event (Admin)
export const updateEventAPI = async (id, eventData) => {
  const response = await API.put(`/events/${id}`, eventData);
  return response.data;
};

// Delete an event (Admin)
export const deleteEventAPI = async (id) => {
  const response = await API.delete(`/events/${id}`);
  return response.data;
};
