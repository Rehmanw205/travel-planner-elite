import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000', // Portu 5000 etdik
});

export default api;