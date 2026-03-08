import React from 'react';
import PropTypes from 'prop-types';

/**
 * Loading spinner component
 */
const Spinner = ({ size = 'medium', message = 'Loading...' }) => {
  const sizeClass = size === 'small' ? 'spinner-border-sm' : '';

  return (
    <div className="spinner-container">
      <div className={`spinner-border text-primary ${sizeClass}`} role="status">
        <span className="visually-hidden">{message}</span>
      </div>
      {message && <p className="mt-2 text-muted">{message}</p>}
    </div>
  );
};

Spinner.propTypes = {
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  message: PropTypes.string,
};

export default Spinner;
