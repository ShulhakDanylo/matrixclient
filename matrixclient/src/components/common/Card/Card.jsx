import React from 'react';
import './Card.css';

const Card = ({
                  children,
                  title,
                  footer,
                  noPadding = false,
                  className = ''
              }) => {
    return (
        <div className={`card ${noPadding ? 'no-padding' : ''} ${className}`}>
            {title && <div className="card-title">{title}</div>}

            <div className="card-content">
                {children}
            </div>

            {footer && <div className="card-footer">{footer}</div>}
        </div>
    );
};

export default Card;
