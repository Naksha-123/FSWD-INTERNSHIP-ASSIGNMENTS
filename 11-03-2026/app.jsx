// ============================================
// TASK LIST APP WITH REACT ROUTER
// Multi-page SPA with Routing
// ============================================

import React, { useState, useEffect, useReducer, useRef, useCallback, useMemo } from 'react';
import { 
    BrowserRouter, 
    Routes, 
    Route, 
    Link, 
    NavLink, 
    useNavigate, 
    useParams,
    useLocation,
    Outlet 
} from 'react-router-dom';

// ============================================
// TASK REDUCER
// ============================================
const taskReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TASK':
            return [...state, action.payload];
        case 'DELETE_TASK':
            return state.filter(task => task.id !== action.payload);
        case 'TOGGLE_TASK':
            return state.map(task =>
                task.id === action.payload
                    ? { ...task, completed: !task.completed }
                    : task
            );
        case 'EDIT_TASK':
            return state.map(task =>
                task.id === action.payload.id
                    ? { ...task, text: action.payload.text }
                    : task
            );
        case 'SET_TASKS':
            return action.payload;
        case 'CLEAR_COMPLETED':
            return state.filter(task => !task.completed);
        default:
            return state;
    }
};

// ============================================
// STYLES
// ============================================
const styles = {
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    nav: {
        background: '#f8f9fa',
        padding: '1rem',
        borderRadius: '8px',
        marginBottom: '2rem',
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
        flexWrap: 'wrap'
    },
    navLink: {
        padding: '0.5rem 1rem',
        textDecoration: 'none',
        color: '#333',
        borderRadius: '4px',
        transition: 'all 0.3s'
    },
    navLinkActive: {
        background: '#007bff',
        color: 'white'
    },
    logo: {
        fontSize: '1.5rem',
        fontWeight: 'bold',
        color: '#007bff',
        marginRight: 'auto'
    },
    header: {
        textAlign: 'center',
        marginBottom: '30px'
    },
    headerH1: {
        color: '#333',
        marginBottom: '5px'
    },
    headerP: {
        color: '#666',
        fontSize: '0.9em'
    },
    stats: {
        display: 'flex',
        justifyContent: 'space-around',
        marginBottom: '30px',
        gap: '1rem'
    },
    statCard: {
        textAlign: 'center',
        padding: '15px',
        background: '#f5f5f5',
        borderRadius: '8px',
        minWidth: '100px',
        flex: 1
    },
    statValue: {
        display: 'block',
        fontSize: '24px',
        fontWeight: 'bold',
        color: '#007bff'
    },
    statLabel: {
        display: 'block',
        fontSize: '14px',
        color: '#666',
        marginTop: '5px'
    },
    addTask: {
        display: 'flex',
        gap: '10px',
        marginBottom: '20px'
    },
    taskInput: {
        flex: 1,
        padding: '12px',
        border: '2px solid #e0e0e0',
        borderRadius: '6px',
        fontSize: '16px',
        outline: 'none'
    },
    addButton: {
        padding: '12px 24px',
        background: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '16px'
    },
    addButtonDisabled: {
        background: '#ccc',
        cursor: 'not-allowed'
    },
    filters: {
        display: 'flex',
        gap: '10px',
        marginBottom: '20px',
        flexWrap: 'wrap'
    },
    filterButton: {
        padding: '8px 16px',
        border: '1px solid #e0e0e0',
        background: 'white',
        borderRadius: '4px',
        cursor: 'pointer'
    },
    filterButtonActive: {
        background: '#007bff',
        color: 'white',
        borderColor: '#007bff'
    },
    clearButton: {
        marginLeft: 'auto',
        background: '#dc3545',
        color: 'white',
        borderColor: '#dc3545',
        padding: '8px 16px',
        border: '1px solid',
        borderRadius: '4px',
        cursor: 'pointer'
    },
    tasks: {
        background: 'white',
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        minHeight: '200px'
    },
    taskItem: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '15px',
        borderBottom: '1px solid #e0e0e0'
    },
    taskItemLast: {
        borderBottom: 'none'
    },
    taskContent: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        flex: 1
    },
    taskCheckbox: {
        width: '20px',
        height: '20px',
        cursor: 'pointer'
    },
    taskText: {
        fontSize: '16px'
    },
    taskTextCompleted: {
        textDecoration: 'line-through',
        color: '#999'
    },
    taskDate: {
        fontSize: '12px',
        color: '#999'
    },
    taskActions: {
        display: 'flex',
        gap: '10px'
    },
    actionButton: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontSize: '16px',
        padding: '5px',
        borderRadius: '4px'
    },
    emptyMessage: {
        textAlign: 'center',
        padding: '40px',
        color: '#999'
    },
    footer: {
        marginTop: '20px',
        textAlign: 'center',
        color: '#666'
    },
    editContainer: {
        display: 'flex',
        gap: '10px',
        flex: 1
    },
    editInput: {
        flex: 1,
        padding: '8px',
        border: '2px solid #007bff',
        borderRadius: '4px',
        fontSize: '16px'
    },
    card: {
        background: 'white',
        borderRadius: '8px',
        padding: '20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '20px'
    },
    cardTitle: {
        fontSize: '1.2rem',
        fontWeight: 'bold',
        marginBottom: '15px',
        color: '#333'
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px',
        marginTop: '20px'
    },
    analyticsCard: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '20px',
        borderRadius: '8px',
        textAlign: 'center'
    },
    progressBar: {
        width: '100%',
        height: '10px',
        background: '#e0e0e0',
        borderRadius: '5px',
        overflow: 'hidden',
        marginTop: '10px'
    },
    progressFill: {
        height: '100%',
        background: '#28a745',
        transition: 'width 0.3s ease'
    },
    settingsGroup: {
        marginBottom: '20px',
        padding: '15px',
        border: '1px solid #e0e0e0',
        borderRadius: '8px'
    },
    settingsLabel: {
        display: 'block',
        marginBottom: '10px',
        fontWeight: 'bold',
        color: '#333'
    },
    settingsSelect: {
        width: '100%',
        padding: '10px',
        border: '2px solid #e0e0e0',
        borderRadius: '4px',
        fontSize: '16px'
    },
    settingsCheckbox: {
        marginRight: '10px',
        cursor: 'pointer'
    }
};

// ============================================
// TASK ITEM COMPONENT
// ============================================
const TaskItem = React.memo(({ 
    task, 
    onToggle, 
    onDelete, 
    onEdit, 
    isEditing, 
    setEditingId,
    editInputRef,
    isLast,
    showDetails = false
}) => {
    const [editText, setEditText] = useState(task.text);
    const navigate = useNavigate();

    const handleEdit = () => {
        setEditingId(task.id);
        setEditText(task.text);
    };

    const handleSave = () => {
        if (editText.trim()) {
            onEdit(task.id, editText);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSave();
        } else if (e.key === 'Escape') {
            setEditingId(null);
        }
    };

    const taskItemStyle = {
        ...styles.taskItem,
        ...(isLast ? styles.taskItemLast : {})
    };

    if (isEditing) {
        return (
            <div style={taskItemStyle}>
                <div style={styles.editContainer}>
                    <input
                        ref={editInputRef}
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={handleKeyPress}
                        onBlur={handleSave}
                        style={styles.editInput}
                    />
                    <div style={styles.taskActions}>
                        <button onClick={handleSave} style={styles.actionButton}>💾</button>
                        <button onClick={() => setEditingId(null)} style={styles.actionButton}>❌</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={taskItemStyle}>
            <div style={styles.taskContent}>
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    style={styles.taskCheckbox}
                />
                <span style={{
                    ...styles.taskText,
                    ...(task.completed ? styles.taskTextCompleted : {})
                }}>
                    {task.text}
                </span>
                <span style={styles.taskDate}>
                    {new Date(task.createdAt).toLocaleDateString()}
                </span>
                {showDetails && (
                    <button 
                        onClick={() => navigate(`/task/${task.id}`)}
                        style={styles.actionButton}
                    >
                        🔍
                    </button>
                )}
            </div>
            <div style={styles.taskActions}>
                <button onClick={handleEdit} style={styles.actionButton}>✏️</button>
                <button onClick={() => onDelete(task.id)} style={styles.actionButton}>🗑️</button>
            </div>
        </div>
    );
});

// ============================================
// HOME PAGE (Task List)
// ============================================
const HomePage = ({ tasks, dispatch, stats }) => {
    const [inputValue, setInputValue] = useState('');
    const [filter, setFilter] = useState('all');
    const [editingId, setEditingId] = useState(null);
    const inputRef = useRef(null);
    const editInputRef = useRef(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    useEffect(() => {
        if (editingId) {
            editInputRef.current?.focus();
        }
    }, [editingId]);

    const handleAddTask = useCallback(() => {
        if (inputValue.trim()) {
            const newTask = {
                id: Date.now(),
                text: inputValue.trim(),
                completed: false,
                createdAt: new Date().toISOString()
            };
            
            dispatch({ type: 'ADD_TASK', payload: newTask });
            setInputValue('');
        }
    }, [inputValue, dispatch]);

    const handleDeleteTask = useCallback((taskId) => {
        dispatch({ type: 'DELETE_TASK', payload: taskId });
    }, [dispatch]);

    const handleToggleTask = useCallback((taskId) => {
        dispatch({ type: 'TOGGLE_TASK', payload: taskId });
    }, [dispatch]);

    const handleEditTask = useCallback((taskId, newText) => {
        if (newText.trim()) {
            dispatch({ type: 'EDIT_TASK', payload: { id: taskId, text: newText.trim() } });
            setEditingId(null);
        }
    }, [dispatch]);

    const handleClearCompleted = useCallback(() => {
        dispatch({ type: 'CLEAR_COMPLETED' });
    }, [dispatch]);

    const handleKeyPress = useCallback((e) => {
        if (e.key === 'Enter') handleAddTask();
    }, [handleAddTask]);

    const filteredTasks = useMemo(() => {
        switch (filter) {
            case 'active': return tasks.filter(task => !task.completed);
            case 'completed': return tasks.filter(task => task.completed);
            default: return tasks;
        }
    }, [tasks, filter]);

    return (
        <div>
            <header style={styles.header}>
                <h1 style={styles.headerH1}>📋 Task List Dashboard</h1>
                <p style={styles.headerP}>Manage your tasks efficiently</p>
            </header>

            {/* Add Task Form */}
            <div style={styles.addTask}>
                <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Enter a new task..."
                    style={styles.taskInput}
                />
                <button 
                    onClick={handleAddTask}
                    style={{
                        ...styles.addButton,
                        ...(!inputValue.trim() ? styles.addButtonDisabled : {})
                    }}
                    disabled={!inputValue.trim()}
                >
                    ➕ Add Task
                </button>
            </div>

            {/* Filter Controls */}
            <div style={styles.filters}>
                <button
                    onClick={() => setFilter('all')}
                    style={{
                        ...styles.filterButton,
                        ...(filter === 'all' ? styles.filterButtonActive : {})
                    }}
                >
                    All ({stats.total})
                </button>
                <button
                    onClick={() => setFilter('active')}
                    style={{
                        ...styles.filterButton,
                        ...(filter === 'active' ? styles.filterButtonActive : {})
                    }}
                >
                    Active ({stats.active})
                </button>
                <button
                    onClick={() => setFilter('completed')}
                    style={{
                        ...styles.filterButton,
                        ...(filter === 'completed' ? styles.filterButtonActive : {})
                    }}
                >
                    Completed ({stats.completed})
                </button>
                {stats.completed > 0 && (
                    <button onClick={handleClearCompleted} style={styles.clearButton}>
                        🗑️ Clear Completed
                    </button>
                )}
            </div>

            {/* Task List */}
            <div style={styles.tasks}>
                {filteredTasks.length === 0 ? (
                    <p style={styles.emptyMessage}>
                        {filter === 'all' ? 'No tasks yet. Add one above!' : 
                         filter === 'active' ? 'No active tasks. Great job!' : 
                         'No completed tasks yet.'}
                    </p>
                ) : (
                    filteredTasks.map((task, index) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggle={handleToggleTask}
                            onDelete={handleDeleteTask}
                            onEdit={handleEditTask}
                            isEditing={editingId === task.id}
                            setEditingId={setEditingId}
                            editInputRef={editInputRef}
                            isLast={index === filteredTasks.length - 1}
                            showDetails={true}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

// ============================================
// ANALYTICS PAGE
// ============================================
const AnalyticsPage = ({ tasks, stats }) => {
    const completionRate = stats.total > 0 ? (stats.completed / stats.total * 100).toFixed(1) : 0;
    
    // Task completion over time (last 7 days)
    const last7Days = [...Array(7)].map((_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - i);
        return date.toLocaleDateString();
    }).reverse();

    const dailyCompletions = last7Days.map(date => {
        return tasks.filter(task => {
            const taskDate = new Date(task.createdAt).toLocaleDateString();
            return taskDate === date && task.completed;
        }).length;
    });

    return (
        <div>
            <header style={styles.header}>
                <h1 style={styles.headerH1}>📊 Analytics Dashboard</h1>
                <p style={styles.headerP}>Track your productivity</p>
            </header>

            <div style={styles.grid}>
                <div style={styles.analyticsCard}>
                    <h3>Completion Rate</h3>
                    <div style={{ fontSize: '48px', fontWeight: 'bold' }}>{completionRate}%</div>
                    <div style={styles.progressBar}>
                        <div style={{ ...styles.progressFill, width: `${completionRate}%` }}></div>
                    </div>
                </div>

                <div style={styles.analyticsCard}>
                    <h3>Total Tasks</h3>
                    <div style={{ fontSize: '48px', fontWeight: 'bold' }}>{stats.total}</div>
                </div>

                <div style={styles.analyticsCard}>
                    <h3>Active Tasks</h3>
                    <div style={{ fontSize: '48px', fontWeight: 'bold' }}>{stats.active}</div>
                </div>

                <div style={styles.analyticsCard}>
                    <h3>Completed</h3>
                    <div style={{ fontSize: '48px', fontWeight: 'bold' }}>{stats.completed}</div>
                </div>
            </div>

            <div style={styles.card}>
                <h2 style={styles.cardTitle}>📈 Daily Completions (Last 7 Days)</h2>
                <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', height: '200px' }}>
                    {dailyCompletions.map((count, index) => (
                        <div key={index} style={{ textAlign: 'center' }}>
                            <div style={{
                                height: `${count * 40}px`,
                                width: '40px',
                                background: '#007bff',
                                borderRadius: '4px 4px 0 0',
                                transition: 'height 0.3s'
                            }}></div>
                            <div style={{ marginTop: '10px', fontSize: '12px' }}>
                                {last7Days[index].slice(0, 5)}
                            </div>
                            <div style={{ fontWeight: 'bold' }}>{count}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// ============================================
// TASK DETAILS PAGE
// ============================================
const TaskDetailsPage = ({ tasks, dispatch }) => {
    const { taskId } = useParams();
    const navigate = useNavigate();
    const task = tasks.find(t => t.id === parseInt(taskId));

    if (!task) {
        return (
            <div style={styles.card}>
                <h2>❌ Task Not Found</h2>
                <p>The task you're looking for doesn't exist.</p>
                <button onClick={() => navigate('/')} style={styles.addButton}>
                    Back to Home
                </button>
            </div>
        );
    }

    const handleDelete = () => {
        dispatch({ type: 'DELETE_TASK', payload: task.id });
        navigate('/');
    };

    const handleToggle = () => {
        dispatch({ type: 'TOGGLE_TASK', payload: task.id });
    };

    return (
        <div>
            <header style={styles.header}>
                <h1 style={styles.headerH1}>📝 Task Details</h1>
            </header>

            <div style={styles.card}>
                <h2 style={styles.cardTitle}>{task.text}</h2>
                
                <div style={{ marginBottom: '20px' }}>
                    <p><strong>Status:</strong> {task.completed ? '✅ Completed' : '⏳ Pending'}</p>
                    <p><strong>Created:</strong> {new Date(task.createdAt).toLocaleString()}</p>
                    <p><strong>Task ID:</strong> {task.id}</p>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <button 
                        onClick={handleToggle}
                        style={{ ...styles.addButton, background: task.completed ? '#dc3545' : '#28a745' }}
                    >
                        {task.completed ? 'Mark as Pending' : 'Mark as Completed'}
                    </button>
                    <button 
                        onClick={handleDelete}
                        style={{ ...styles.addButton, background: '#dc3545' }}
                    >
                        Delete Task
                    </button>
                    <button 
                        onClick={() => navigate('/')}
                        style={{ ...styles.addButton, background: '#6c757d' }}
                    >
                        Back
                    </button>
                </div>
            </div>
        </div>
    );
};

// ============================================
// SETTINGS PAGE
// ============================================
const SettingsPage = () => {
    const [settings, setSettings] = useState(() => {
        const saved = localStorage.getItem('app-settings');
        return saved ? JSON.parse(saved) : {
            theme: 'light',
            notifications: true,
            defaultFilter: 'all',
            itemsPerPage: 10
        };
    });

    useEffect(() => {
        localStorage.setItem('app-settings', JSON.stringify(settings));
    }, [settings]);

    return (
        <div>
            <header style={styles.header}>
                <h1 style={styles.headerH1}>⚙️ Settings</h1>
                <p style={styles.headerP}>Customize your app experience</p>
            </header>

            <div style={styles.card}>
                <div style={styles.settingsGroup}>
                    <label style={styles.settingsLabel}>
                        Theme
                        <select 
                            value={settings.theme}
                            onChange={(e) => setSettings({...settings, theme: e.target.value})}
                            style={styles.settingsSelect}
                        >
                            <option value="light">Light</option>
                            <option value="dark">Dark</option>
                            <option value="system">System Default</option>
                        </select>
                    </label>
                </div>

                <div style={styles.settingsGroup}>
                    <label style={styles.settingsLabel}>
                        <input 
                            type="checkbox"
                            checked={settings.notifications}
                            onChange={(e) => setSettings({...settings, notifications: e.target.checked})}
                            style={styles.settingsCheckbox}
                        />
                        Enable Notifications
                    </label>
                </div>

                <div style={styles.settingsGroup}>
                    <label style={styles.settingsLabel}>
                        Default Filter
                        <select 
                            value={settings.defaultFilter}
                            onChange={(e) => setSettings({...settings, defaultFilter: e.target.value})}
                            style={styles.settingsSelect}
                        >
                            <option value="all">All Tasks</option>
                            <option value="active">Active Tasks</option>
                            <option value="completed">Completed Tasks</option>
                        </select>
                    </label>
                </div>

                <div style={styles.settingsGroup}>
                    <label style={styles.settingsLabel}>
                        Items Per Page
                        <select 
                            value={settings.itemsPerPage}
                            onChange={(e) => setSettings({...settings, itemsPerPage: parseInt(e.target.value)})}
                            style={styles.settingsSelect}
                        >
                            <option value="5">5</option>
                            <option value="10">10</option>
                            <option value="20">20</option>
                            <option value="50">50</option>
                        </select>
                    </label>
                </div>

                <button 
                    onClick={() => {
                        localStorage.clear();
                        window.location.reload();
                    }}
                    style={{ ...styles.addButton, background: '#dc3545' }}
                >
                    Reset All Settings
                </button>
            </div>
        </div>
    );
};

// ============================================
// ABOUT PAGE
// ============================================
const AboutPage = () => {
    return (
        <div>
            <header style={styles.header}>
                <h1 style={styles.headerH1}>ℹ️ About This App</h1>
                <p style={styles.headerP}>Learn more about the Task Management System</p>
            </header>

            <div style={styles.card}>
                <h2 style={styles.cardTitle}>📱 Features</h2>
                <ul style={{ lineHeight: '2' }}>
                    <li>✅ Create, read, update, and delete tasks</li>
                    <li>✅ Mark tasks as complete/incomplete</li>
                    <li>✅ Filter tasks by status</li>
                    <li>✅ Persistent storage with localStorage</li>
                    <li>✅ Analytics dashboard with charts</li>
                    <li>✅ Responsive design for all devices</li>
                    <li>✅ Keyboard shortcuts for efficiency</li>
                    <li>✅ Dark mode support (coming soon)</li>
                </ul>
            </div>

            <div style={styles.card}>
                <h2 style={styles.cardTitle}>🛠️ Technologies Used</h2>
                <ul style={{ lineHeight: '2' }}>
                    <li>⚛️ React 18 with Hooks</li>
                    <li>🚦 React Router v6 for navigation</li>
                    <li>💾 LocalStorage for data persistence</li>
                    <li>🎨 Inline CSS for styling</li>
                    <li>📊 Custom analytics calculations</li>
                </ul>
            </div>

            <div style={styles.card}>
                <h2 style={styles.cardTitle}>👨‍💻 Developer</h2>
                <p>This app was built as a demonstration of React Router implementation with multiple pages, state management, and modern React practices.</p>
                <p style={{ marginTop: '10px' }}>
                    <strong>Version:</strong> 1.0.0<br />
                    <strong>Last Updated:</strong> March 2026
                </p>
            </div>
        </div>
    );
};

// ============================================
// NAVIGATION COMPONENT
// ============================================
const Navigation = () => {
    const location = useLocation();
    
    return (
        <nav style={styles.nav}>
            <div style={styles.logo}>📝 TaskMaster</div>
            <NavLink 
                to="/" 
                style={({ isActive }) => ({
                    ...styles.navLink,
                    ...(isActive ? styles.navLinkActive : {})
                })}
            >
                🏠 Home
            </NavLink>
            <NavLink 
                to="/analytics" 
                style={({ isActive }) => ({
                    ...styles.navLink,
                    ...(isActive ? styles.navLinkActive : {})
                })}
            >
                📊 Analytics
            </NavLink>
            <NavLink 
                to="/settings" 
                style={({ isActive }) => ({
                    ...styles.navLink,
                    ...(isActive ? styles.navLinkActive : {})
                })}
            >
                ⚙️ Settings
            </NavLink>
            <NavLink 
                to="/about" 
                style={({ isActive }) => ({
                    ...styles.navLink,
                    ...(isActive ? styles.navLinkActive : {})
                })}
            >
                ℹ️ About
            </NavLink>
        </nav>
    );
};

// ============================================
// LAYOUT COMPONENT
// ============================================
const Layout = ({ children, stats }) => {
    return (
        <div style={styles.container}>
            <Navigation />
            
            {/* Global Stats Bar */}
            <div style={styles.stats}>
                <div style={styles.statCard}>
                    <span style={styles.statValue}>{stats.total}</span>
                    <span style={styles.statLabel}>Total Tasks</span>
                </div>
                <div style={styles.statCard}>
                    <span style={styles.statValue}>{stats.active}</span>
                    <span style={styles.statLabel}>Active</span>
                </div>
                <div style={styles.statCard}>
                    <span style={styles.statValue}>{stats.completed}</span>
                    <span style={styles.statLabel}>Completed</span>
                </div>
            </div>

            {/* Page Content */}
            {children}

            {/* Footer */}
            <footer style={styles.footer}>
                <p>© 2026 TaskMaster - All rights reserved</p>
            </footer>
        </div>
    );
};

// ============================================
// MAIN APP COMPONENT
// ============================================
const App = () => {
    const [tasks, dispatch] = useReducer(taskReducer, [], () => {
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks ? JSON.parse(savedTasks) : [];
    });

    // Save to localStorage
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    // Calculate stats
    const stats = useMemo(() => {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const active = total - completed;
        return { total, completed, active };
    }, [tasks]);

    return (
        <BrowserRouter>
            <Layout stats={stats}>
                <Routes>
                    <Route path="/" element={
                        <HomePage 
                            tasks={tasks} 
                            dispatch={dispatch} 
                            stats={stats}
                        />
                    } />
                    <Route path="/analytics" element={
                        <AnalyticsPage 
                            tasks={tasks} 
                            stats={stats}
                        />
                    } />
                    <Route path="/task/:taskId" element={
                        <TaskDetailsPage 
                            tasks={tasks} 
                            dispatch={dispatch}
                        />
                    } />
                    <Route path="/settings" element={<SettingsPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="*" element={
                        <div style={styles.card}>
                            <h2>404 - Page Not Found</h2>
                            <p>The page you're looking for doesn't exist.</p>
                            <button 
                                onClick={() => window.location.href = '/'}
                                style={styles.addButton}
                            >
                                Go Home
                            </button>
                        </div>
                    } />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
};

export default App;
