import apiClient from './apiClient';

const PERSONS_ENDPOINT = '/persons';

/**
 * Servicio para manejar las operaciones CRUD de personas
 */
const personService = {
  /**
   * Obtiene todas las personas
   */
  getAllPersons: async () => {
    const response = await apiClient.get(PERSONS_ENDPOINT);
    return response.data;
  },

  /**
   * Obtiene una persona por su ID
   */
  getPersonById: async (id) => {
    const response = await apiClient.get(`${PERSONS_ENDPOINT}/${id}`);
    return response.data;
  },

  /**
   * Crea una nueva persona
   */
  createPerson: async (personData) => {
    const response = await apiClient.post(PERSONS_ENDPOINT, personData);
    return response.data;
  },

  /**
   * Actualiza una persona existente
   */
  updatePerson: async (id, personData) => {
    const response = await apiClient.put(`${PERSONS_ENDPOINT}/${id}`, personData);
    return response.data;
  },

  /**
   * Elimina una persona
   */
  deletePerson: async (id) => {
    const response = await apiClient.delete(`${PERSONS_ENDPOINT}/${id}`);
    return response.data;
  }
};

export default personService;
