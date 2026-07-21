import React from 'react';
import './LoadingSpinner.css';

/**
 * Reusable animated loading spinner.
 * @param {string} [message] - Optional status message shown below the spinner.
 */
function LoadingSpinner({ message }) {
  return (
    <div className="spinner-wrap">
      <div className="spinner" aria-label="Loading" />
      {message && <p className="spinner-msg">{message}</p>}
    </div>
  );
}

export default LoadingSpinner;
