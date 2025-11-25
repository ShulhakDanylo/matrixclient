import React, { useState } from 'react';
import authApi from '../../../services/api/authApi';
import './RegisterForm.css';

const RegisterForm = ({ isOpen, onClose, onSwitchToLogin }) => {
    const [formData, setFormData] = useState({
        name: '',
        surname: '',       // ← додано прізвище
        email: '',
        password: '',
        confirmPassword: ''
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

        if (!formData.name) newErrors.name = "Ім'я обов'язкове";
        if (!formData.surname) newErrors.surname = "Прізвище обов'язкове"; // ← валідація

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

        if (formData.confirmPassword !== formData.password) {
            newErrors.confirmPassword = "Паролі не збігаються";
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

        // --- ВИКЛИК API ---
        const payload = {
            name: formData.name,
            surname: formData.surname, // ← додано
            email: formData.email,
            password: formData.password
        };

        const result = await authApi.register(payload);

        if (result.success) {
            console.log("Успішна реєстрація:", result.data);
            onClose();
        } else {
            setErrors({ email: result.error });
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
                    <h2 className="modal-title">Реєстрація</h2>
                    <p className="modal-subtitle">Створіть акаунт для доступу до калькулятора</p>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">

                    {/* Ім’я */}
                    <div className="form-group">
                        <label htmlFor="name">Ім'я</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Ваше ім'я"
                            value={formData.name}
                            onChange={handleChange}
                            className={errors.name ? 'error' : ''}
                        />
                        {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>

                    {/* Прізвище */}
                    <div className="form-group">
                        <label htmlFor="surname">Прізвище</label>
                        <input
                            type="text"
                            id="surname"
                            name="surname"
                            placeholder="Ваше прізвище"
                            value={formData.surname}
                            onChange={handleChange}
                            className={errors.surname ? 'error' : ''}
                        />
                        {errors.surname && <span className="error-text">{errors.surname}</span>}
                    </div>

                    {/* Email */}
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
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

                    {/* Підтвердити пароль */}
                    <div className="form-group">
                        <label htmlFor="confirmPassword">Підтвердіть пароль</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            placeholder="••••••••"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className={errors.confirmPassword ? 'error' : ''}
                        />
                        {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
                    </div>

                    <button type="submit" className="btn-submit">Зареєструватися</button>
                </form>

                <div className="modal-footer">
                    <p>
                        Вже маєте акаунт?{' '}
                        <button type="button" onClick={onSwitchToLogin} className="link-button">
                            Увійти
                        </button>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default RegisterForm;
