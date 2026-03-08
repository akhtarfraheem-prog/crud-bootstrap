// API Base URL
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// API Endpoints
export const API_ENDPOINTS = {
  ITEMS: '/items',
};

// App Constants
export const APP_CONSTANTS = {
  APP_NAME: 'CRUD Application',
  APP_DESCRIPTION: 'Manage your items with ease',
};

// Messages
export const MESSAGES = {
  SUCCESS: {
    ITEM_CREATED: 'Item created successfully!',
    ITEM_UPDATED: 'Item updated successfully!',
    ITEM_DELETED: 'Item deleted successfully!',
  },
  ERROR: {
    FETCH_ITEMS: 'Error fetching items. Make sure the backend server is running.',
    CREATE_ITEM: 'Error creating item. Please try again.',
    UPDATE_ITEM: 'Error updating item. Please try again.',
    DELETE_ITEM: 'Error deleting item. Please try again.',
    NETWORK_ERROR: 'Network error. Please check your connection.',
  },
  VALIDATION: {
    REQUIRED_FIELDS: 'Please fill in all fields',
    INVALID_PRICE: 'Please enter a valid price',
  },
  CONFIRM: {
    DELETE_ITEM: 'Are you sure you want to delete this item?',
  },
};
