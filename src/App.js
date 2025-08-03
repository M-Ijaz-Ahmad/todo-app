import React, { useState } from 'react';
import './App.css';
import { Plus, Trash2, Check } from 'lucide-react';

function App() {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');

    const addTodo = (e) => {
        e.preventDefault();
        if (inputValue.trim() !== '') {
            setTodos([...todos, { id: Date.now(), text: inputValue, completed: false }]);
            setInputValue('');
        }
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    return (
        <div className="App">
            <div className="container">
                <h1>Todo App</h1>

                <form onSubmit={addTodo} className="todo-form">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Add a new todo..."
                        className="todo-input"
                    />
                    <button type="submit" className="add-button">
                        <Plus size={20} />
                    </button>
                </form>

                <div className="todo-list">
                    {todos.map(todo => (
                        <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                            <button
                                onClick={() => toggleTodo(todo.id)}
                                className="toggle-button"
                            >
                                <Check size={16} />
                            </button>
                            <span className="todo-text">{todo.text}</span>
                            <button
                                onClick={() => deleteTodo(todo.id)}
                                className="delete-button"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                </div>

                {todos.length === 0 && (
                    <p className="empty-state">No todos yet. Add one above!</p>
                )}
            </div>
        </div>
    );
}

export default App; 