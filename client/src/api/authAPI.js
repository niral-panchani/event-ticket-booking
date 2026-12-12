
import API from './axios';

export const registerAPI = async (userData) => {
  const response = await API.post('/auth/register', userData);
  return response.data;
};

export const loginAPI = async (userData) => {
  const response = await API.post('/auth/login', userData);
  return response.data;
};

export const getMeAPI = async (token) => {
  const response = await API.get('/auth/me', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};
