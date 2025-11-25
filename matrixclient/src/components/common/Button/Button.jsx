import React from 'react';
import './Button.css';

const Button = ({
                    children,
                    onClick,
                    type = 'button',
                    variant = 'primary',
                    size = 'medium',
                    fullWidth = false,
                    disabled = false,
                    icon,
                    className = '',
                    ...props
                }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`button ${variant} ${size} ${fullWidth ? 'fullWidth' : ''} ${className}`}
            {...props}
        >
            {icon && <span className="icon">{icon}</span>}
            {children}
        </button>
    );
};

export default Button;

