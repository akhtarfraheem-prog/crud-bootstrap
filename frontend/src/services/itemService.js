import apiClient from './apiClient';
import { API_ENDPOINTS } from '../constants';

/**
 * Item Service
 * Handles all API calls related to items
 */
const itemService = {
  /**
   * Get all items
   * @returns {Promise} Array of items
   */
  getAllItems: async () => {
    const response = await apiClient.get(API_ENDPOINTS.ITEMS);
    return response.data;
  },

  /**
   * Get single item by ID
   * @param {string} id - Item ID
   * @returns {Promise} Item object
   */
  getItemById: async (id) => {
    const response = await apiClient.get(`${API_ENDPOINTS.ITEMS}/${id}`);
    return response.data;
  },

  /**
   * Create new item
   * @param {Object} itemData - Item data {name, description, price}
   * @returns {Promise} Created item object
   */
  createItem: async (itemData) => {
    const response = await apiClient.post(API_ENDPOINTS.ITEMS, itemData);
    return response.data;
  },

  /**
   * Update item by ID
   * @param {string} id - Item ID
   * @param {Object} itemData - Updated item data
   * @returns {Promise} Updated item object
   */
  updateItem: async (id, itemData) => {
    const response = await apiClient.put(`${API_ENDPOINTS.ITEMS}/${id}`, itemData);
    return response.data;
  },

  /**
   * Delete item by ID
   * @param {string} id - Item ID
   * @returns {Promise} Success message
   */
  deleteItem: async (id) => {
    const response = await apiClient.delete(`${API_ENDPOINTS.ITEMS}/${id}`);
    return response.data;
  },
};

export default itemService;
