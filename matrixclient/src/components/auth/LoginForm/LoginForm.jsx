import React, { useState } from 'react';
import authApi from '../../../services/api/authApi.js';
import './LoginForm.css';

const LoginForm  = ({ isOpen, onClose, onSwitchToRegister }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const [errors, setErrors] = useState({});

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.email) {
            newErrors.email = "Email обов'язковий";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Невірний формат email";
        }

        if (!formData.password) {
            newErrors.password = "Пароль обов'язковий";
        } else if (formData.password.length < 6) {
            newErrors.password = "Пароль має бути не менше 6 символів";
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const payload = {
            email: formData.email,
            password: formData.password,
        };

        // 🔵 ВИКЛИК АВТОРИЗАЦІЇ
        const result = await authApi.login(payload);

        if (result.success) {
            console.log("Успішний вхід:", result.data);
            onClose();
        } else {
            // Виводимо помилки з бекенду
            setErrors({
                email: result.error || "Помилка входу"
            });
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>

                <button className="modal-close" onClick={onClose}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                </button>

                <div className="modal-header">
                    <div className="modal-icon">⚡</div>
                    <h2 className="modal-title">Вхід</h2>
                    <p className="modal-subtitle">Введіть свої дані для входу</p>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">

                    {/* Email */}
                    <div className="form-group">
                        <label htmlFor="email">Email адреса</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={handleChange}
                            className={errors.email ? 'error' : ''}
                        />
                        {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>

                    {/* Пароль */}
                    <div className="form-group">
                        <label htmlFor="password">Пароль</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                            className={errors.password ? 'error' : ''}
                        />
                        {errors.password && <span className="error-text">{errors.password}</span>}
                    </div>

                    <button type="submit" className="btn-submit">Увійти</button>
                </form>

                <div className="modal-footer">
                    <p>
                        Немає акаунту?{' '}
                        <button type="button" onClick={onSwitchToRegister} className="link-button">
                            Зареєструватися
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginForm;
