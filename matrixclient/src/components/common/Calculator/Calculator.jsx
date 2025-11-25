// src/pages/MatrixCalculator.jsx
import React, { useState, useEffect } from 'react';
import { useMatrixStore } from "../../../store/TaskStore.js";
import { userStorage } from '../../../services/storage/UserStorage.js';
import { taskApi } from '../../../services/api/TaskApi.js';
import './Calculator.css';

const MAX_SIZE = 10;
const MIN_SIZE = 1;

const MatrixCalculator = () => {
    const { createTask, tasks, updateTask, isLoading, error } = useMatrixStore();
    const [matrixA, setMatrixA] = useState([[0]]);
    const [matrixB, setMatrixB] = useState([[0]]);
    const [currentTaskId, setCurrentTaskId] = useState(null);

    const [rowsA, setRowsA] = useState(1);
    const [colsA, setColsA] = useState(1);
    const [rowsB, setRowsB] = useState(1);
    const [colsB, setColsB] = useState(1);

    const currentTask = tasks.find(t => t.id === currentTaskId);
    const result = currentTask?.ResultJson ? JSON.parse(currentTask.ResultJson) : null;
    const taskStatus = currentTask?.Status;

    // --- редагування матриці ---
    const handleMatrixChange = (matrix, setMatrix, row, col, value) => {
        const newMatrix = matrix.map(r => [...r]);
        newMatrix[row][col] = value === '' ? '' : Number(value);
        setMatrix(newMatrix);
    };

    const resizeMatrix = (setMatrix, newRows, newCols) => {
        const matrix = Array(newRows).fill(0).map(() => Array(newCols).fill(0));
        setMatrix(matrix);
    };

    // --- створення задачі ---
    const handleCalculate = async () => {
        const user = userStorage.getUser();
        if (!user || !user.id) {
            console.error('Користувач не авторизований або userId відсутній');
            return;
        }

        const response = await createTask(matrixA, matrixB, user.id);
        if (response.success) {
            setCurrentTaskId(response.data.id);
        } else {
            console.error(response.error);
        }
    };

    // --- polling для отримання результату по ID ---
    useEffect(() => {
        let interval;
        if (currentTaskId) {
            interval = setInterval(async () => {
                const updated = await taskApi.getMatrixTaskById(currentTaskId);
                if (updated.success) {
                    updateTask(currentTaskId, updated.data);

                    if ([2, 3, 4].includes(updated.data.Status)) {
                        clearInterval(interval);
                    }
                }
            }, 2000); // перевірка кожні 2 секунди
        }

        return () => clearInterval(interval);
    }, [currentTaskId, updateTask]);

    const getStatusText = (status) => {
        const statusMap = {
            0: 'В черзі...',
            1: 'Обчислюється...',
            2: 'Готово!',
            3: 'Помилка',
            4: 'Скасовано',
        };
        return statusMap[status] || 'Невідомо';
    };

    const renderMatrix = (matrix, setMatrix, label) => (
        <div className="matrix-container">
            <h3 className="matrix-label">{label}</h3>
            <div className="matrix-wrapper">
                <div className="matrix-bracket left-bracket">[</div>
                <div className="matrix-grid">
                    {matrix.map((row, i) => (
                        <div key={i} className="matrix-row">
                            {row.map((value, j) => (
                                <input
                                    key={j}
                                    type="text"
                                    inputMode="numeric"
                                    value={value}
                                    onChange={(e) => handleMatrixChange(matrix, setMatrix, i, j, e.target.value)}
                                    className="matrix-input"
                                    placeholder="0"
                                />
                            ))}
                        </div>
                    ))}
                </div>
                <div className="matrix-bracket right-bracket">]</div>
            </div>
        </div>
    );

    return (
        <div className="landing-page">
            <div className="landing-header">
                <div className="logo">
                    <div className="logo-icon">∑</div>
                    <div className="logo-text">MatrixCalc</div>
                </div>
            </div>

            <div className="landing-hero">
                <div className="hero-badge">Множення матриць</div>
                <h1 className="hero-title">Калькулятор <span className="gradient-text">MatrixCalc</span></h1>
                <p className="hero-subtitle">Вводь матриці до 10x10, обчислюй множення та отримуй результат з бекенду</p>

                {/* Розмірності */}
                <div className="dimension-controls">
                    <div className="dimension-section">
                        <h4>Розмірність матриці A</h4>
                        <div className="dimension-inputs">
                            <div className="input-group">
                                <label>Рядки:</label>
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    value={rowsA}
                                    onChange={(e) => {
                                        const val = Math.max(MIN_SIZE, Math.min(MAX_SIZE, Number(e.target.value) || MIN_SIZE));
                                        setRowsA(val);
                                        resizeMatrix(setMatrixA, val, colsA);
                                    }}
                                    className="dimension-input"
                                />
                            </div>
                            <span className="multiply-sign">×</span>
                            <div className="input-group">
                                <label>Стовпці:</label>
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    value={colsA}
                                    onChange={(e) => {
                                        const val = Math.max(MIN_SIZE, Math.min(MAX_SIZE, Number(e.target.value) || MIN_SIZE));
                                        setColsA(val);
                                        resizeMatrix(setMatrixA, rowsA, val);
                                    }}
                                    className="dimension-input"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="dimension-section">
                        <h4>Розмірність матриці B</h4>
                        <div className="dimension-inputs">
                            <div className="input-group">
                                <label>Рядки:</label>
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    value={rowsB}
                                    onChange={(e) => {
                                        const val = Math.max(MIN_SIZE, Math.min(MAX_SIZE, Number(e.target.value) || MIN_SIZE));
                                        setRowsB(val);
                                        resizeMatrix(setMatrixB, val, colsB);
                                    }}
                                    className="dimension-input"
                                />
                            </div>
                            <span className="multiply-sign">×</span>
                            <div className="input-group">
                                <label>Стовпці:</label>
                                <input
                                    type="text"
                                    inputMode="numeric"
                                    value={colsB}
                                    onChange={(e) => {
                                        const val = Math.max(MIN_SIZE, Math.min(MAX_SIZE, Number(e.target.value) || MIN_SIZE));
                                        setColsB(val);
                                        resizeMatrix(setMatrixB, rowsB, val);
                                    }}
                                    className="dimension-input"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Матриці */}
                <div className="matrices-container">
                    {renderMatrix(matrixA, setMatrixA, "Матриця A")}
                    <div className="multiply-operator">×</div>
                    {renderMatrix(matrixB, setMatrixB, "Матриця B")}
                </div>

                {/* Кнопка */}
                <div className="hero-buttons">
                    <button className="btn-primary btn-calculate" onClick={handleCalculate} disabled={isLoading}>
                        {isLoading ? 'Обчислюємо...' : '🧮 Обчислити результат'}
                    </button>
                </div>

                {error && <div className="error-message">{error}</div>}

                {/* Статус */}
                {currentTask && taskStatus !== 2 && (
                    <div className="status-message">
                        <div className="status-spinner"></div>
                        <span>{getStatusText(taskStatus)}</span>
                    </div>
                )}

                {/* Результат */}
                {result && taskStatus === 2 && (
                    <div className="result-section">
                        <h3 className="result-title">✨ Результат множення</h3>
                        <div className="matrix-container result-matrix">
                            <div className="matrix-wrapper">
                                <div className="matrix-bracket left-bracket">[</div>
                                <div className="matrix-grid">
                                    {result.map((row, i) => (
                                        <div key={i} className="matrix-row">
                                            {row.map((val, j) => (
                                                <div key={j} className="matrix-cell-result">{val}</div>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                                <div className="matrix-bracket right-bracket">]</div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Помилка */}
                {currentTask && taskStatus === 3 && (
                    <div className="error-message">
                        ❌ Помилка при обчисленні. Перевірте розмірність матриць.
                    </div>
                )}
            </div>
        </div>
    );
};

export default MatrixCalculator;
