// src/pages/HistoryPage.jsx
import React, { useEffect } from 'react';
import { useMatrixStore} from "../../../store/TaskStore.js";
import './History.css';

const History = ({ userId }) => {
    const { tasks, fetchTasks, deleteTask, isLoading, error } = useMatrixStore();

    useEffect(() => {
        fetchTasks(userId);
    }, [userId]);

    return (
        <div className="landing-page">
            <div className="landing-header">
                <div className="logo">
                    <div className="logo-icon">∑</div>
                    <div className="logo-text">MatrixCalc</div>
                </div>
            </div>

            <div className="landing-hero">
                <div className="hero-badge">Історія обчислень</div>
                <h1 className="hero-title">
                    Мої <span className="gradient-text">Розрахунки</span>
                </h1>
                <p className="hero-subtitle">
                    Тут показані всі твої приклади множення матриць та їх результати
                </p>

                {error && <p className="error-text">{error}</p>}
                {isLoading && <p>Завантаження...</p>}
                {!isLoading && tasks.length === 0 && <p>Історія порожня.</p>}

                <div className="landing-features">
                    {tasks.map((task) => (
                        <div key={task.id} className="feature-card">
                            <div
                                className="featured-badge"
                                style={{
                                    background:
                                        task.status === 2
                                            ? 'linear-gradient(to right, #34d399, #10b981)'
                                            : task.status === 3
                                                ? 'linear-gradient(to right, #f87171, #ef4444)'
                                                : 'linear-gradient(to right, #facc15, #f59e0b)',
                                }}
                            >
                                {['Queued', 'Running', 'Completed', 'Failed', 'Cancelled'][task.status]}
                            </div>

                            <h3>Приклад #{task.id}</h3>
                            <div className="matrix-display-container">
                                <MatrixDisplay matrix={task.matrixA} title="Матриця A" />
                                <MatrixDisplay matrix={task.matrixB} title="Матриця B" />
                                {task.result && <MatrixDisplay matrix={task.result} title="Результат" />}
                            </div>

                            <button
                                className="btn-secondary"
                                style={{ marginTop: '1rem' }}
                                onClick={() => deleteTask(task.id)}
                            >
                                Видалити
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const MatrixDisplay = ({ matrix, title }) => (
    <div className="matrix-card">
        <h4>{title}</h4>
        {matrix.map((row, i) => (
            <div key={i} className="matrix-row">
                {row.map((val, j) => (
                    <div key={j} className="matrix-cell">
                        {val}
                    </div>
                ))}
            </div>
        ))}
    </div>
);

export default History;
;
