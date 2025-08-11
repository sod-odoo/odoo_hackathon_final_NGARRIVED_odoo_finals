import React from 'react';
import { validatePassword, getPasswordStrengthColor, getPasswordStrengthBgColor } from '../utils/passwordValidation';

const PasswordStrengthIndicator = ({ password, showRequirements = true }) => {
  if (!password) return null;

  const validation = validatePassword(password);
  const strengthColor = getPasswordStrengthColor(validation.strength);
  const strengthBgColor = getPasswordStrengthBgColor(validation.strength);

  const requirements = [
    { key: 'minLength', label: 'At least 8 characters', icon: '✓' },
    { key: 'hasUppercase', label: 'One uppercase letter', icon: '✓' },
    { key: 'hasLowercase', label: 'One lowercase letter', icon: '✓' },
    { key: 'hasNumber', label: 'One number', icon: '✓' },
    { key: 'hasSpecialChar', label: 'One special character', icon: '✓' }
  ];

  return (
    <div className="password-strength-indicator">
      {/* Strength Bar */}
      <div className="strength-bar-container">
        <div className="strength-bar">
          <div 
            className={`strength-fill ${strengthBgColor}`}
            style={{ width: `${(validation.strength / 5) * 100}%` }}
          ></div>
        </div>
        <span className={`strength-label ${strengthColor}`}>
          {validation.strengthLabel}
        </span>
      </div>

      {/* Requirements List */}
      {showRequirements && (
        <div className="requirements-list">
          {requirements.map((req) => (
            <div 
              key={req.key} 
              className={`requirement-item ${validation.requirements[req.key] ? 'met' : 'unmet'}`}
            >
              <span className="requirement-icon">
                {validation.requirements[req.key] ? '✓' : '✗'}
              </span>
              <span className="requirement-text">{req.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PasswordStrengthIndicator;
