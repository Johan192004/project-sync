import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/projects/SearchBar';
import ProjectList from '../components/projects/ProjectList';
import ProjectForm from '../components/projects/ProjectForm';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import { useProjects } from '../hooks/useProjects';

const ProjectsPage = () => {
  const navigate = useNavigate();
  const {
    projects,
    loading,
    error,
    fetchProjects,
    createProject,
    updateProject,
    deleteProject,
    searchProjects,
    filterByStatus,
  } = useProjects();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isFormLoading, setIsFormLoading] = useState(false);

  const handleSearch = (searchTerm) => {
    if (searchTerm.trim()) {
      searchProjects(searchTerm);
    } else {
      fetchProjects();
    }
  };

  const handleFilterStatus = (status) => {
    if (status) {
      filterByStatus(status);
    } else {
      fetchProjects();
    }
  };

  const handleCreateClick = () => {
    setSelectedProject(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleDeleteClick = async (projectId) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await deleteProject(projectId);
      } catch (error) {
        console.error('Failed to delete project:', error);
      }
    }
  };

  const handleFormSubmit = async (formData) => {
    setIsFormLoading(true);
    try {
      if (selectedProject) {
        await updateProject(selectedProject.id, formData);
      } else {
        await createProject(formData);
      }
      setIsModalOpen(false);
      setSelectedProject(null);
    } catch (error) {
      console.error('Failed to save project:', error);
    } finally {
      setIsFormLoading(false);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
            <p className="text-gray-600 mt-1">
              Manage and track all your organization's projects
            </p>
          </div>
          <button onClick={handleCreateClick} className="btn-primary">
            + New Project
          </button>
        </div>

        <SearchBar onSearch={handleSearch} onFilterStatus={handleFilterStatus} />
      </div>

      {error && <ErrorMessage message={error} onRetry={fetchProjects} />}

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader size="lg" />
        </div>
      ) : (
        <ProjectList
          projects={projects}
          onEdit={handleEditClick}
          onDelete={handleDeleteClick}
        />
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={selectedProject ? 'Edit Project' : 'Create New Project'}
      >
        <ProjectForm
          project={selectedProject}
          onSubmit={handleFormSubmit}
          onCancel={handleModalClose}
          isLoading={isFormLoading}
        />
      </Modal>
    </div>
  );
};

export default ProjectsPage;
