
import axios from 'axios';
import { getLocalStorageData } from '../helpers/LocalStorageHelper';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL+process.env.REACT_APP_API_VERSION ;


const ApiConfig = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
});


ApiConfig.interceptors.request.use(
  (config) => {
    const token = getLocalStorageData();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

ApiConfig.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.error('Unauthorized - redirect to login');
    }
    return Promise.reject(error);
  }
);

export default ApiConfig;
