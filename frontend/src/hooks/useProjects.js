import { useState, useEffect } from 'react';
import { projectService } from '../services/projectService';

export const useProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await projectService.getAllProjects();
      setProjects(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  const createProject = async (projectData) => {
    setLoading(true);
    setError(null);
    try {
      const newProject = await projectService.createProject(projectData);
      setProjects((prev) => [...prev, newProject]);
      return newProject;
    } catch (err) {
      setError(err.message || 'Failed to create project');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateProject = async (id, projectData) => {
    setLoading(true);
    setError(null);
    try {
      const updatedProject = await projectService.updateProject(id, projectData);
      setProjects((prev) =>
        prev.map((project) => (project.id === id ? updatedProject : project))
      );
      return updatedProject;
    } catch (err) {
      setError(err.message || 'Failed to update project');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteProject = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await projectService.deleteProject(id);
      setProjects((prev) => prev.filter((project) => project.id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete project');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const searchProjects = async (name) => {
    setLoading(true);
    setError(null);
    try {
      const data = await projectService.searchProjectsByName(name);
      setProjects(data);
    } catch (err) {
      setError(err.message || 'Failed to search projects');
    } finally {
      setLoading(false);
    }
  };

  const filterByStatus = async (status) => {
    setLoading(true);
    setError(null);
    try {
      const data = await projectService.getProjectsByStatus(status);
      setProjects(data);
    } catch (err) {
      setError(err.message || 'Failed to filter projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return {
    projects,
    loading,
    error,
    fetchProjects,
    createProject,
    updateProject,
    deleteProject,
    searchProjects,
    filterByStatus,
  };
};
