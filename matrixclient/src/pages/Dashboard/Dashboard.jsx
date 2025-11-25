import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/layout/Sidebar/Sidebar.jsx';
import Calculator from "../../components/common/Calculator/Calculator.jsx";
import History from "../../components/common/History/History.jsx";
import { useAuthStore } from '../../store/authStore';
import { useMatrixStore } from '../../store/TaskStore.js';
import './Dashboard.css';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('calculator'); // вкладка за замовчуванням
    const navigate = useNavigate();
    const { user, logout } = useAuthStore();
    const { tasks, isLoading, error } = useMatrixStore();

    const handleTabChange = (tabId) => setActiveTab(tabId);

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    if (!user) return null;

    return (
        <div className="dashboard">
            <Sidebar
                user={user}
                activeTab={activeTab}
                onTabChange={handleTabChange}
                onLogout={handleLogout}
            />

            <main className="dashboard__main">
                {activeTab === 'calculator' && <Calculator />}
                {activeTab === 'history' && <History tasks={tasks} isLoading={isLoading} error={error} />}
            </main>
        </div>
    );
};

export default Dashboard;
