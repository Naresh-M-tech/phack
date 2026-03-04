import React from 'react';

const Card = ({ children, className = '', style = {} }) => (
    <div
        className={`glass-card ${className}`}
        style={{
            transition: 'var(--transition-smooth)',
            ...style
        }}
    >
        {children}
    </div>
);

const Button = ({ children, variant = "primary", onClick, style = {}, type = "button" }) => {
    const baseClass = variant === "primary" ? "btn-primary" : "btn-secondary";
    return (
        <button
            className={baseClass}
            onClick={onClick}
            style={style}
            type={type}
        >
            {children}
        </button>
    );
};

const Input = ({ placeholder, type = "text", value, onChange, style = {} }) => (
    <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
            padding: '12px',
            background: 'var(--surface-color)',
            border: '1px solid var(--border-color)',
            borderRadius: '8px',
            color: 'white',
            width: '100%',
            outline: 'none',
            ...style
        }}
    />
);

export { Card, Button, Input };
