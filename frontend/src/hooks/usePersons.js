import { useState, useEffect, useCallback } from 'react';
import personService from '../services/personService';

/**
 * Hook personalizado para manejar las operaciones de personas
 */
export const usePersons = () => {
  const [persons, setPersons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Obtiene todas las personas
   */
  const fetchPersons = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await personService.getAllPersons();
      setPersons(data);
    } catch (err) {
      setError(err.message || 'Error al cargar las personas');
      console.error('Error fetching persons:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Obtiene una persona por ID
   */
  const fetchPersonById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const data = await personService.getPersonById(id);
      return data;
    } catch (err) {
      setError(err.message || 'Error al cargar la persona');
      console.error('Error fetching person:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Crea una nueva persona
   */
  const createPerson = useCallback(async (personData) => {
    setLoading(true);
    setError(null);
    try {
      const newPerson = await personService.createPerson(personData);
      setPersons(prev => [...prev, newPerson]);
      return newPerson;
    } catch (err) {
      setError(err.message || 'Error al crear la persona');
      console.error('Error creating person:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Actualiza una persona existente
   */
  const updatePerson = useCallback(async (id, personData) => {
    setLoading(true);
    setError(null);
    try {
      const updatedPerson = await personService.updatePerson(id, personData);
      setPersons(prev =>
        prev.map(person => person.id === id ? updatedPerson : person)
      );
      return updatedPerson;
    } catch (err) {
      setError(err.message || 'Error al actualizar la persona');
      console.error('Error updating person:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Elimina una persona
   */
  const deletePerson = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await personService.deletePerson(id);
      setPersons(prev => prev.filter(person => person.id !== id));
    } catch (err) {
      setError(err.message || 'Error al eliminar la persona');
      console.error('Error deleting person:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPersons();
  }, [fetchPersons]);

  return {
    persons,
    loading,
    error,
    fetchPersons,
    fetchPersonById,
    createPerson,
    updatePerson,
    deletePerson
  };
};
