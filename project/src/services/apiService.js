import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      localStorage.removeItem('userId');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    if (response.data.success) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('role', response.data.user.role);
      localStorage.setItem('userId', response.data.user.id);
    }
    return response.data;
  },

  verify: async () => {
    const response = await api.get('/auth/verify');
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
  },
};

export const userAPI = {
  getAll: async () => {
    const response = await api.get('/users/get/users');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/users/get/user/${id}`);
    return response.data;
  },

  create: async (userData) => {
    const response = await api.post('/users/create/users', userData);
    return response.data;
  },

  update: async (id, userData) => {
    const response = await api.put(`/users/update/user/${id}`, userData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/users/delete/user/${id}`);
    return response.data;
  },
};

export const cityAPI = {
  getAll: async () => {
    const response = await api.get('/cities');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/cities/${id}`);
    return response.data;
  },

  create: async (cityData) => {
    const response = await api.post('/cities', cityData);
    return response.data;
  },

  update: async (id, cityData) => {
    const response = await api.put(`/cities/${id}`, cityData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/cities/${id}`);
    return response.data;
  },
};

export const hotelAPI = {
  getAll: async () => {
    const response = await api.get('/hotels');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/hotels/${id}`);
    return response.data;
  },

  getByCity: async (cityName) => {
    const response = await api.get('/hotels');
    const hotels = response.data.hotels.filter(
      (hotel) => hotel.cityId?.cityname?.toLowerCase() === cityName.toLowerCase()
    );
    return { ...response.data, hotels };
  },

  create: async (hotelData) => {
    const response = await api.post('/hotels', hotelData);
    return response.data;
  },

  update: async (id, hotelData) => {
    const response = await api.put(`/hotels/${id}`, hotelData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/hotels/${id}`);
    return response.data;
  },
};

export const roomAPI = {
  getAll: async () => {
    const response = await api.get('/rooms');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/rooms/${id}`);
    return response.data;
  },

  create: async (roomData) => {
    const response = await api.post('/rooms', roomData);
    return response.data;
  },

  update: async (id, roomData) => {
    const response = await api.put(`/rooms/${id}`, roomData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/rooms/${id}`);
    return response.data;
  },
};

export const bookingAPI = {
  getAll: async () => {
    const response = await api.get('/bookings/get');
    return response.data;
  },

 getByUserId: async (userId) => {
  const response = await api.get(`/bookings/user/${userId}`);
  return response.data;
},

  create: async (bookingData) => {
    const response = await api.post('/bookings', bookingData);
    return response.data;
  },

  update: async (id, bookingData) => {
    const response = await api.put(`/bookings/${id}`, bookingData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/bookings/${id}`);
    return response.data;
  },
};

export const contactAPI = {
  getAll: async () => {
    const response = await api.get('/contact/get/contact');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/contact/get/contact/${id}`);
    return response.data;
  },

  create: async (contactData) => {
    const response = await api.post('/contact/create/contact', contactData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/contact/delete/contact/${id}`);
    return response.data;
  },
};

export default api;