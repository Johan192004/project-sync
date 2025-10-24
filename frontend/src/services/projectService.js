import apiClient from './apiClient';
import { API_ENDPOINTS } from '../config/api';

export const projectService = {
  // Get all projects
  getAllProjects: async () => {
    const response = await apiClient.get(API_ENDPOINTS.PROJECTS);
    return response.data;
  },

  // Get project by ID
  getProjectById: async (id) => {
    const response = await apiClient.get(API_ENDPOINTS.PROJECT_BY_ID(id));
    return response.data;
  },

  // Get projects by status
  getProjectsByStatus: async (status) => {
    const response = await apiClient.get(API_ENDPOINTS.PROJECTS_BY_STATUS(status));
    return response.data;
  },

  // Search projects by name
  searchProjectsByName: async (name) => {
    const response = await apiClient.get(API_ENDPOINTS.PROJECTS_SEARCH, {
      params: { name },
    });
    return response.data;
  },

  // Create new project
  createProject: async (projectData) => {
    const payload = {
      ...projectData,
      responsiblePerson: projectData.personId ? { id: parseInt(projectData.personId) } : null
    };
    delete payload.personId;
    const response = await apiClient.post(API_ENDPOINTS.PROJECTS, payload);
    return response.data;
  },

  // Update project
  updateProject: async (id, projectData) => {
    const payload = {
      ...projectData,
      responsiblePerson: projectData.personId ? { id: parseInt(projectData.personId) } : null
    };
    delete payload.personId;
    const response = await apiClient.put(API_ENDPOINTS.PROJECT_BY_ID(id), payload);
    return response.data;
  },

  // Delete project
  deleteProject: async (id) => {
    const response = await apiClient.delete(API_ENDPOINTS.PROJECT_BY_ID(id));
    return response.data;
  },
};
