// API calls to backend
import axios from 'axios';

const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api' });

export const login = (data) => API.post('/auth/login', data);
export const signup = (data) => API.post('/auth/signup', data);
export const getPlans = () => API.get('/plans');
export const getUser = (id) => API.get(`/users/${id}`);
// Add more API calls as needed

export default API;
