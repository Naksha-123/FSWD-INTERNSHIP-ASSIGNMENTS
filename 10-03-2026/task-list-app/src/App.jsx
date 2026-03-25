// ============================================
// DYNAMIC TASK LIST WITH HOOKS (NO CSS IMPORT)
// Complete React Component with Add/Delete
// ============================================

import React, { useState, useEffect, useReducer, useRef, useCallback, useMemo } from 'react';

// ============================================
// TASK REDUCER (Alternative to useState)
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
// CSS STYLES (Inline styles object)
// ============================================
const styles = {
    container: {
        maxWidth: '600px',
        margin: '0 auto',
        padding: '20px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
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
        marginBottom: '30px'
    },
    statCard: {
        textAlign: 'center',
        padding: '15px',
        background: '#f5f5f5',
        borderRadius: '8px',
        minWidth: '100px'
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
    taskInputFocus: {
        borderColor: '#007bff'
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
    addButtonHover: {
        background: '#0056b3'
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
    switchButton: {
        textAlign: 'center',
        marginTop: '20px'
    },
    switchButtonInner: {
        padding: '10px 20px',
        background: '#28a745',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
    }
};

// ============================================
// MAIN TASK LIST COMPONENT
// ============================================
const TaskList = () => {
    // Using useState for some state
    const [inputValue, setInputValue] = useState('');
    const [filter, setFilter] = useState('all'); // all, active, completed
    const [editingId, setEditingId] = useState(null);
    
    // Using useReducer for tasks (more complex state)
    const [tasks, dispatch] = useReducer(taskReducer, [], () => {
        // Initialize from localStorage
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks ? JSON.parse(savedTasks) : [];
    });

    // Refs for auto-focus
    const inputRef = useRef(null);
    const editInputRef = useRef(null);

    // ========================================
    // EFFECTS
    // ========================================
    
    // Save to localStorage whenever tasks change
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        console.log('Tasks saved to localStorage:', tasks);
    }, [tasks]);

    // Auto-focus on input when component mounts
    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    // Auto-focus on edit input when editing starts
    useEffect(() => {
        if (editingId) {
            editInputRef.current?.focus();
        }
    }, [editingId]);

    // ========================================
    // CALLBACKS (memoized functions)
    // ========================================
    
    const handleAddTask = useCallback(() => {
        if (inputValue.trim()) {
            const newTask = {
                id: Date.now(),
                text: inputValue.trim(),
                completed: false,
                createdAt: new Date().toISOString(),
                priority: 'medium' // default priority
            };
            
            dispatch({ type: 'ADD_TASK', payload: newTask });
            setInputValue('');
            
            // Show success message
            console.log('✅ Task added:', newTask.text);
        }
    }, [inputValue]);

    const handleDeleteTask = useCallback((taskId) => {
        dispatch({ type: 'DELETE_TASK', payload: taskId });
        console.log('🗑️ Task deleted, ID:', taskId);
    }, []);

    const handleToggleTask = useCallback((taskId) => {
        dispatch({ type: 'TOGGLE_TASK', payload: taskId });
    }, []);

    const handleEditTask = useCallback((taskId, newText) => {
        if (newText.trim()) {
            dispatch({
                type: 'EDIT_TASK',
                payload: { id: taskId, text: newText.trim() }
            });
            setEditingId(null);
        }
    }, []);

    const handleClearCompleted = useCallback(() => {
        dispatch({ type: 'CLEAR_COMPLETED' });
    }, []);

    const handleKeyPress = useCallback((e) => {
        if (e.key === 'Enter') {
            handleAddTask();
        }
    }, [handleAddTask]);

    // ========================================
    // MEMOIZED VALUES
    // ========================================
    
    const filteredTasks = useMemo(() => {
        switch (filter) {
            case 'active':
                return tasks.filter(task => !task.completed);
            case 'completed':
                return tasks.filter(task => task.completed);
            default:
                return tasks;
        }
    }, [tasks, filter]);

    const stats = useMemo(() => {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const active = total - completed;
        
        return { total, completed, active };
    }, [tasks]);

    // ========================================
    // RENDER
    // ========================================
    
    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <h1 style={styles.headerH1}>📋 Dynamic Task List</h1>
                <p style={styles.headerP}>Using React Hooks: useState, useEffect, useReducer, useCallback, useMemo, useRef</p>
            </header>

            {/* Stats Section */}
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
                    onFocus={(e) => e.target.style.borderColor = styles.taskInputFocus.borderColor}
                    onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                />
                <button 
                    onClick={handleAddTask}
                    style={{
                        ...styles.addButton,
                        ...(!inputValue.trim() ? styles.addButtonDisabled : {})
                    }}
                    disabled={!inputValue.trim()}
                    onMouseEnter={(e) => {
                        if (inputValue.trim()) {
                            e.target.style.background = styles.addButtonHover.background;
                        }
                    }}
                    onMouseLeave={(e) => {
                        if (inputValue.trim()) {
                            e.target.style.background = styles.addButton.background;
                        }
                    }}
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
                    All
                </button>
                <button
                    onClick={() => setFilter('active')}
                    style={{
                        ...styles.filterButton,
                        ...(filter === 'active' ? styles.filterButtonActive : {})
                    }}
                >
                    Active
                </button>
                <button
                    onClick={() => setFilter('completed')}
                    style={{
                        ...styles.filterButton,
                        ...(filter === 'completed' ? styles.filterButtonActive : {})
                    }}
                >
                    Completed
                </button>
                {stats.completed > 0 && (
                    <button
                        onClick={handleClearCompleted}
                        style={styles.clearButton}
                    >
                        🗑️ Clear Completed
                    </button>
                )}
            </div>

            {/* Task List */}
            <div style={styles.tasks}>
                {filteredTasks.length === 0 ? (
                    <p style={styles.emptyMessage}>
                        {filter === 'all' 
                            ? 'No tasks yet. Add one above!' 
                            : filter === 'active' 
                                ? 'No active tasks. Great job!' 
                                : 'No completed tasks yet.'}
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
                            styles={styles}
                        />
                    ))
                )}
            </div>

            {/* Footer with task count */}
            <footer style={styles.footer}>
                <p>{stats.active} tasks remaining</p>
                <small>Last updated: {new Date().toLocaleTimeString()}</small>
            </footer>
        </div>
    );
};

// ============================================
// TASK ITEM COMPONENT (Child Component)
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
    styles
}) => {
    const [editText, setEditText] = useState(task.text);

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
                        <button 
                            onClick={handleSave} 
                            style={styles.actionButton}
                            onMouseEnter={(e) => e.target.style.background = '#f0f0f0'}
                            onMouseLeave={(e) => e.target.style.background = 'none'}
                        >
                            💾
                        </button>
                        <button 
                            onClick={() => setEditingId(null)} 
                            style={styles.actionButton}
                            onMouseEnter={(e) => e.target.style.background = '#f0f0f0'}
                            onMouseLeave={(e) => e.target.style.background = 'none'}
                        >
                            ❌
                        </button>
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
            </div>
            <div style={styles.taskActions}>
                <button 
                    onClick={handleEdit}
                    style={styles.actionButton}
                    onMouseEnter={(e) => e.target.style.background = '#f0f0f0'}
                    onMouseLeave={(e) => e.target.style.background = 'none'}
                    title="Edit task"
                >
                    ✏️
                </button>
                <button 
                    onClick={() => onDelete(task.id)}
                    style={styles.actionButton}
                    onMouseEnter={(e) => e.target.style.background = '#f0f0f0'}
                    onMouseLeave={(e) => e.target.style.background = 'none'}
                    title="Delete task"
                >
                    🗑️
                </button>
            </div>
        </div>
    );
});

// ============================================
// CUSTOM HOOK: useLocalStorage
// ============================================
const useLocalStorage = (key, initialValue) => {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(error);
            return initialValue;
        }
    });

    const setValue = (value) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            window.localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
            console.error(error);
        }
    };

    return [storedValue, setValue];
};

// ============================================
// TASK LIST WITH CUSTOM HOOK
// Alternative implementation using custom hook
// ============================================
const TaskListWithCustomHook = () => {
    const [tasks, setTasks] = useLocalStorage('tasks-custom', []);
    const [inputValue, setInputValue] = useState('');
    const inputRef = useRef();

    const addTask = () => {
        if (inputValue.trim()) {
            setTasks([...tasks, {
                id: Date.now(),
                text: inputValue.trim(),
                completed: false,
                createdAt: new Date().toISOString()
            }]);
            setInputValue('');
        }
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.headerH1}>📝 Using Custom Hook: useLocalStorage</h2>
            <div style={styles.addTask}>
                <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Add task..."
                    style={styles.taskInput}
                />
                <button 
                    onClick={addTask}
                    style={{
                        ...styles.addButton,
                        ...(!inputValue.trim() ? styles.addButtonDisabled : {})
                    }}
                    disabled={!inputValue.trim()}
                >
                    Add
                </button>
            </div>
            <div style={styles.tasks}>
                {tasks.length === 0 ? (
                    <p style={styles.emptyMessage}>No tasks yet. Add one above!</p>
                ) : (
                    tasks.map((task, index) => (
                        <div key={task.id} style={{
                            ...styles.taskItem,
                            ...(index === tasks.length - 1 ? styles.taskItemLast : {})
                        }}>
                            <div style={styles.taskContent}>
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleTask(task.id)}
                                    style={styles.taskCheckbox}
                                />
                                <span style={{
                                    ...styles.taskText,
                                    ...(task.completed ? styles.taskTextCompleted : {})
                                }}>
                                    {task.text}
                                </span>
                            </div>
                            <button 
                                onClick={() => deleteTask(task.id)}
                                style={styles.actionButton}
                            >
                                🗑️
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

// ============================================
// MAIN APP COMPONENT
// ============================================
const App = () => {
    const [showCustomHook, setShowCustomHook] = useState(false);

    return (
        <div>
            {!showCustomHook ? <TaskList /> : <TaskListWithCustomHook />}
            
            <div style={styles.switchButton}>
                <button 
                    onClick={() => setShowCustomHook(!showCustomHook)}
                    style={styles.switchButtonInner}
                >
                    Switch to {showCustomHook ? 'Main' : 'Custom Hook'} Version
                </button>
            </div>
        </div>
    );
};

export default App;