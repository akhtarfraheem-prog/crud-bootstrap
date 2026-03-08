/**
 * Validate item form data
 * @param {Object} values - Form values
 * @returns {Object} Validation errors
 */
export const validateItemForm = (values) => {
  const errors = {};

  // Name validation
  if (!values.name || values.name.trim() === '') {
    errors.name = 'Name is required';
  } else if (values.name.length < 3) {
    errors.name = 'Name must be at least 3 characters';
  } else if (values.name.length > 50) {
    errors.name = 'Name must not exceed 50 characters';
  }

  // Description validation
  if (!values.description || values.description.trim() === '') {
    errors.description = 'Description is required';
  } else if (values.description.length < 10) {
    errors.description = 'Description must be at least 10 characters';
  } else if (values.description.length > 500) {
    errors.description = 'Description must not exceed 500 characters';
  }

  // Price validation
  if (!values.price) {
    errors.price = 'Price is required';
  } else {
    const priceNum = parseFloat(values.price);
    if (isNaN(priceNum)) {
      errors.price = 'Price must be a valid number';
    } else if (priceNum < 0) {
      errors.price = 'Price must be a positive number';
    } else if (priceNum > 999999) {
      errors.price = 'Price is too large';
    }
  }

  return errors;
};

/**
 * Check if form has errors
 * @param {Object} errors - Errors object
 * @returns {boolean} True if has errors
 */
export const hasErrors = (errors) => {
  return Object.keys(errors).length > 0;
};
