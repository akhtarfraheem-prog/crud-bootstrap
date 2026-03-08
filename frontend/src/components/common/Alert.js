import React from 'react';
import PropTypes from 'prop-types';

/**
 * Alert component for displaying messages
 */
const Alert = ({ type = 'info', message, onClose, dismissible = true }) => {
  if (!message) return null;

  const alertClass = `alert alert-${type} ${dismissible ? 'alert-dismissible' : ''} fade show`;

  return (
    <div className={alertClass} role="alert">
      {message}
      {dismissible && onClose && (
        <button
          type="button"
          className="btn-close"
          onClick={onClose}
          aria-label="Close"
        ></button>
      )}
    </div>
  );
};

Alert.propTypes = {
  type: PropTypes.oneOf(['primary', 'secondary', 'success', 'danger', 'warning', 'info']),
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func,
  dismissible: PropTypes.bool,
};

export default Alert;
