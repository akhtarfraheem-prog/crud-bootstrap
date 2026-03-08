import { useState, useEffect, useCallback } from 'react';
import itemService from '../services/itemService';
import { MESSAGES } from '../constants';

/**
 * Custom hook for managing items state and operations
 * @returns {Object} Items state and CRUD operations
 */
const useItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingItem, setEditingItem] = useState(null);

  /**
   * Fetch all items from the API
   */
  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await itemService.getAllItems();
      setItems(data);
    } catch (err) {
      setError(MESSAGES.ERROR.FETCH_ITEMS);
      console.error('Error fetching items:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Create a new item
   * @param {Object} itemData - Item data to create
   * @returns {boolean} Success status
   */
  const createItem = async (itemData) => {
    try {
      setError('');
      const newItem = await itemService.createItem(itemData);
      setItems((prevItems) => [newItem, ...prevItems]);
      return true;
    } catch (err) {
      setError(MESSAGES.ERROR.CREATE_ITEM);
      console.error('Error creating item:', err);
      return false;
    }
  };

  /**
   * Update an existing item
   * @param {string} id - Item ID
   * @param {Object} itemData - Updated item data
   * @returns {boolean} Success status
   */
  const updateItem = async (id, itemData) => {
    try {
      setError('');
      const updatedItem = await itemService.updateItem(id, itemData);
      setItems((prevItems) =>
        prevItems.map((item) => (item._id === id ? updatedItem : item))
      );
      setEditingItem(null);
      return true;
    } catch (err) {
      setError(MESSAGES.ERROR.UPDATE_ITEM);
      console.error('Error updating item:', err);
      return false;
    }
  };

  /**
   * Delete an item
   * @param {string} id - Item ID
   */
  const deleteItem = async (id) => {
    if (!window.confirm(MESSAGES.CONFIRM.DELETE_ITEM)) {
      return;
    }

    try {
      setError('');
      await itemService.deleteItem(id);
      setItems((prevItems) => prevItems.filter((item) => item._id !== id));
    } catch (err) {
      setError(MESSAGES.ERROR.DELETE_ITEM);
      console.error('Error deleting item:', err);
    }
  };

  /**
   * Set item for editing
   * @param {Object} item - Item to edit
   */
  const startEditItem = (item) => {
    setEditingItem(item);
  };

  /**
   * Cancel editing
   */
  const cancelEdit = () => {
    setEditingItem(null);
  };

  /**
   * Clear error message
   */
  const clearError = () => {
    setError('');
  };

  // Fetch items on mount
  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return {
    items,
    loading,
    error,
    editingItem,
    fetchItems,
    createItem,
    updateItem,
    deleteItem,
    startEditItem,
    cancelEdit,
    clearError,
  };
};

export default useItems;
