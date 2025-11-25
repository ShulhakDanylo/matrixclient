import React from 'react';
import './Input.css';

const Input = ({
                   type = 'text',
                   placeholder,
                   value,
                   onChange,
                   label,
                   error,
                   disabled = false,
                   icon,
                   className = '',
                   ...props
               }) => {
    return (
        <div className={`input-wrapper ${className}`}>
            {label && <label className="input-label">{label}</label>}

            <div className="input-inner">
                {icon && <span className="input-icon">{icon}</span>}
                <input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    disabled={disabled}
                    className="input-field"
                    {...props}
                />
            </div>

            {error && <span className="input-error">{error}</span>}
        </div>
    );
};

export default Input;
