import React, { useState } from 'react';
import './LandingPage.css';
import LoginForm from '../../components/auth/LoginForm/LoginForm.jsx';
import RegisterForm from '../../components/auth/RegisterForm/RegisterForm.jsx';
const LandingPage = () => {
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [isRegisterOpen, setIsRegisterOpen] = useState(false);

    // Функції для відкриття/закриття модалки
    const openLogin = () => setIsLoginOpen(true);
    const closeLogin = () => setIsLoginOpen(false);
    const openRegister = () => setIsRegisterOpen(true);
    const closeRegister = () => setIsRegisterOpen(false);
    
    const switchToRegister = () => {
        
        console.log('Switch to Register');
    };
    const switchToLogin = () => {
        closeRegister();
        openLogin();
    };
    // Виклик після успішного логіну
     

    return (
        <div className="landing-page">

            {/* Header */}
            <header className="landing-header">
                <div className="logo">
                    <div className="logo-icon">⚡</div>
                    <span className="logo-text">Matrix Pro</span>
                </div>
            </header>

            {/* Hero Section */}
            <div className="landing-hero">
                <div className="hero-badge">
                    <span>✨ Професійний інструмент</span>
                </div>

                <h1 className="hero-title">
                    Множення матриць
                    <span className="gradient-text"> нового рівня</span>
                </h1>

                <p className="hero-subtitle">
                    Швидко, точно та зручно. Виконуйте складні математичні обчислення
                    з професійним калькулятором матриць
                </p>

                <div className="hero-buttons">
                    <button
                        className="btn-hero btn-primary"
                        onClick={openLogin} // відкриваємо LoginModal
                    >
                        <span>Почати роботу</span>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>

                    <button
                        className="btn-hero btn-secondary"
                        onClick={openRegister}
                    >
                        Реєстрація
                    </button>
                </div>

                {/* Stats */}
                <div className="hero-stats">
                    <div className="stat-item">
                        <div className="stat-number">10K+</div>
                        <div className="stat-label">Обчислень</div>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat-item">
                        <div className="stat-number">99.9%</div>
                        <div className="stat-label">Точність</div>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat-item">
                        <div className="stat-number">1s</div>
                        <div className="stat-label">Швидкість</div>
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="landing-features">
                <div className="feature-card">
                    <div className="feature-icon">⚡</div>
                    <h3>Блискавична швидкість</h3>
                    <p>Миттєве множення матриць будь-якої складності та розміру</p>
                </div>

                <div className="feature-card featured">
                    <div className="featured-badge">Популярне</div>
                    <div className="feature-icon">📊</div>
                    <h3>Історія операцій</h3>
                    <p>Автоматичне збереження всіх обчислень з можливістю швидкого доступу</p>
                </div>

                <div className="feature-card">
                    <div className="feature-icon">🎯</div>
                    <h3>Простота використання</h3>
                    <p>Інтуїтивний інтерфейс, який зрозумілий з першого погляду</p>
                </div>
            </div>

           
            <LoginForm
                isOpen={isLoginOpen}
                onClose={closeLogin}
                onSwitchToRegister={switchToRegister}
            />
            <RegisterForm
                isOpen={isRegisterOpen}
                onClose={closeRegister}
                onSwitchToLogin={switchToLogin}
            />
        </div>
    );
};

export default LandingPage;
