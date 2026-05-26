import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const authService = {
  register: (userData) => {
    return axios.post(`${API_BASE_URL}/auth/register`, userData);
  },
  login: (credentials) => {
    return axios.post(`${API_BASE_URL}/auth/login`, credentials);
  },
  getProfile: (token) => {
    return axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  },
  getAllUsers: (token) => {
    return axios.get(`${API_BASE_URL}/auth/users`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }
};

export const messageService = {
  getMessages: (recipientId, token) => {
    return axios.get(`${API_BASE_URL}/messages/${recipientId}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
  },
  sendMessage: (messageData, token) => {
    return axios.post(`${API_BASE_URL}/messages`, messageData, {
      headers: { Authorization: `Bearer ${token}` }
    });
  },
  markAsRead: (messageIds, token) => {
    return axios.put(`${API_BASE_URL}/messages/read`, { messageIds }, {
      headers: { Authorization: `Bearer ${token}` }
    });
  }
};
