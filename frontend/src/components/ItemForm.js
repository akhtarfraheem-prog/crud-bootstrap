import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import useForm from '../hooks/useForm';
import { validateItemForm } from '../utils/validators';

/**
 * ItemForm Component
 * Form for creating and editing items
 */
const ItemForm = ({ onSubmit, editingItem, onCancelEdit }) => {
  const initialValues = {
    name: '',
    description: '',
    price: ''
  };

  const submitHandler = async (values) => {
    return editingItem 
      ? await onSubmit(editingItem._id, values)
      : await onSubmit(values);
  };

  const {
    values,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    updateValues,
  } = useForm(initialValues, submitHandler, validateItemForm);

  // Update form when editing item changes
  useEffect(() => {
    if (editingItem) {
      updateValues({
        name: editingItem.name,
        description: editingItem.description,
        price: editingItem.price
      });
    } else {
      updateValues(initialValues);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editingItem]);

  const handleCancel = () => {
    updateValues(initialValues);
    onCancelEdit();
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-4">
          {editingItem ? 'Edit Item' : 'Add New Item'}
        </h5>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="text"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              id="name"
              name="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Enter item name"
              disabled={isSubmitting}
            />
            {errors.name && (
              <div className="invalid-feedback">{errors.name}</div>
            )}
          </div>
          <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              className={`form-control ${errors.description ? 'is-invalid' : ''}`}
              id="description"
              name="description"
              value={values.description}
              onChange={handleChange}
              rows="3"
              placeholder="Enter description"
              disabled={isSubmitting}
            ></textarea>
            {errors.description && (
              <div className="invalid-feedback">{errors.description}</div>
            )}
          </div>
          <div className="mb-3">
            <label htmlFor="price" className="form-label">Price</label>
            <input
              type="number"
              className={`form-control ${errors.price ? 'is-invalid' : ''}`}
              id="price"
              name="price"
              value={values.price}
              onChange={handleChange}
              placeholder="Enter price"
              step="0.01"
              min="0"
              disabled={isSubmitting}
            />
            {errors.price && (
              <div className="invalid-feedback">{errors.price}</div>
            )}
          </div>
          <div className="d-grid gap-2">
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  {editingItem ? 'Updating...' : 'Adding...'}
                </>
              ) : (
                editingItem ? 'Update Item' : 'Add Item'
              )}
            </button>
            {editingItem && (
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

ItemForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
  editingItem: PropTypes.object,
  onCancelEdit: PropTypes.func.isRequired,
};

export default ItemForm;
