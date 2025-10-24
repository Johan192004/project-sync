import { useState } from 'react';
import { usePersons } from '../hooks/usePersons';
import PersonList from '../components/persons/PersonList';
import PersonForm from '../components/persons/PersonForm';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';

/**
 * Página principal para la gestión de personas
 */
const PersonsPage = () => {
  const { persons, loading, error, createPerson, updatePerson, deletePerson } = usePersons();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);

  const handleCreatePerson = () => {
    setSelectedPerson(null);
    setIsModalOpen(true);
  };

  const handleEditPerson = (person) => {
    setSelectedPerson(person);
    setIsModalOpen(true);
  };

  const handleDeletePerson = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta persona?')) {
      try {
        await deletePerson(id);
      } catch (err) {
        alert('Error al eliminar la persona: ' + err.message);
      }
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (selectedPerson) {
        await updatePerson(selectedPerson.id, formData);
      } else {
        await createPerson(formData);
      }
      setIsModalOpen(false);
      setSelectedPerson(null);
    } catch (err) {
      alert('Error al guardar la persona: ' + err.message);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setSelectedPerson(null);
  };

  if (loading && persons.length === 0) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Personas</h1>
          <p className="text-gray-600 mt-2">Gestiona las personas responsables de los proyectos</p>
        </div>
        <button
          onClick={handleCreatePerson}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nueva Persona
        </button>
      </div>

      {error && <ErrorMessage message={error} />}

      <PersonList
        persons={persons}
        onEdit={handleEditPerson}
        onDelete={handleDeletePerson}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={handleCancel}
        title={selectedPerson ? 'Editar Persona' : 'Nueva Persona'}
      >
        <PersonForm
          person={selectedPerson}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </Modal>
    </div>
  );
};

export default PersonsPage;
