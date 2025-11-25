import React from 'react';
import { Calculator, History } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {

    const menuItems = [
        { path: '/calculator', icon: Calculator, label: 'Калькулятор' },
        { path: '/history', icon: History, label: 'Історія' },
    ];

    const handleLogout = () => {
    };

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h2>Matrix Pro</h2>
                <p>Професійні обчислення</p>
            </div>

            <nav className="sidebar-menu">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;

                    return (
                        <div
                            key={item.path}
                            className={`menu-item ${isActive ? 'active' : ''}`}
                        >
                            <Icon className="menu-icon" />
                            <span className="menu-label">{item.label}</span>
                        </div>
                    );
                })}
            </nav>

            <div className="sidebar-footer">
                <div className="user-info">
                    <p className="user-name">User Account</p>
                    <p className="user-email">user@email.com</p>
                </div>
                <button className="logout-button" onClick={handleLogout}>
                    Вийти
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
