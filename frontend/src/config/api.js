const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const API_ENDPOINTS = {
  PROJECTS: `${API_BASE_URL}/projects`,
  PROJECTS_BY_STATUS: (status) => `${API_BASE_URL}/projects/status/${status}`,
  PROJECTS_SEARCH: `${API_BASE_URL}/projects/search`,
  PROJECT_BY_ID: (id) => `${API_BASE_URL}/projects/${id}`,
};

export default API_BASE_URL;
