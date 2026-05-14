import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

export const moduleAPI = {
  getAllModules: () => axios.get(`${API_BASE_URL}/api/modules`),
};

