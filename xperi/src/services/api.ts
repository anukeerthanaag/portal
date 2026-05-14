import axios from 'axios';

const API_BASE = 'http://localhost:5000';

export const authAPI = {
  login: (email: string, password: string) => axios.post(`${API_BASE}/login`, { email, password }),
  signup: (name: string, email: string, password: string, role: string) => 
    axios.post(`${API_BASE}/signup`, { name, email, password, role })
};

export const progressAPI = {
  saveProgress: (data: any) => axios.post(`${API_BASE}/progress`, data, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  }),
  getMyProgress: () => axios.get(`${API_BASE}/progress`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  }),
  getAllProgress: () => axios.get(`${API_BASE}/all-progress`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  })
};

export const adminAPI = {
  getTeachers: () => axios.get(`${API_BASE}/admin/teachers`, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  })
};

export const modulesAPI = {
  getModules: () => axios.get(`${API_BASE}/modules`),
  updateModuleStatus: (moduleId: number, status: string) => 
    axios.put(`${API_BASE}/modules/${moduleId}`, { status }, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
};


