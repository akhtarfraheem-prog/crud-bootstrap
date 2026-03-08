import React from 'react';
import useItems from './hooks/useItems';
import ItemList from './components/ItemList';
import ItemForm from './components/ItemForm';
import { Alert } from './components/common';
import { APP_CONSTANTS } from './constants';
import './App.css';

/**
 * Main App Component
 * Manages the CRUD application state and layout
 */
function App() {
  const {
    items,
    loading,
    error,
    editingItem,
    createItem,
    updateItem,
    deleteItem,
    startEditItem,
    cancelEdit,
    clearError,
  } = useItems();

  return (
    <div className="App">
      <div className="container app-container">
        {/* Header */}
        <header className="text-center mb-5">
          <h1 className="display-4 fw-bold text-primary mb-2">
            {APP_CONSTANTS.APP_NAME}
          </h1>
          <p className="lead text-muted">{APP_CONSTANTS.APP_DESCRIPTION}</p>
        </header>

        {/* Error Alert */}
        {error && (
          <Alert 
            type="danger" 
            message={error} 
            onClose={clearError} 
          />
        )}

        {/* Main Content */}
        <div className="row">
          {/* Form Section */}
          <div className="col-lg-4 mb-4">
            <ItemForm
              onSubmit={editingItem ? updateItem : createItem}
              editingItem={editingItem}
              onCancelEdit={cancelEdit}
            />
          </div>

          {/* Items List Section */}
          <div className="col-lg-8">
            <ItemList
              items={items}
              onEdit={startEditItem}
              onDelete={deleteItem}
              loading={loading}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center mt-5 py-3 text-muted">
        <small>&copy; {new Date().getFullYear()} {APP_CONSTANTS.APP_NAME}. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;
