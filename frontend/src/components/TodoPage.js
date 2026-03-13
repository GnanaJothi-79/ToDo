import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProgressBar from './ProgressBar';
import './TodoPage.css';

const API_URL = 'http://localhost:5000/api/todos';

const TodoPage = ({ onFinishDay }) => {
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const date = new Date();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  const dayName = days[date.getDay()];
  const monthName = months[date.getMonth()];
  const dayNumber = date.getDate();

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setError('');
    try {
      const response = await axios.get(API_URL);
      setTodos(response.data);
    } catch (error) {
      console.error('Error fetching todos:', error);
      setError('Failed to fetch todos. Please make sure the backend server is running.');
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setLoading(true);
    setError('');
    
    try {
      const response = await axios.post(API_URL, { text: inputText.trim() });
      setTodos([response.data, ...todos]);
      setInputText('');
    } catch (error) {
      console.error('Error adding todo:', error);
      setError(error.response?.data?.message || 'Failed to add todo');
    } finally {
      setLoading(false);
    }
  };

  const toggleTodo = async (id) => {
    try {
      const response = await axios.patch(`${API_URL}/${id}`);
      setTodos(todos.map(todo => 
        todo._id === id ? response.data : todo
      ));
    } catch (error) {
      console.error('Error toggling todo:', error);
      setError('Failed to update todo');
    }
  };

  const finishDay = async () => {
    try {
      await axios.delete(`${API_URL}/completed/all`);
      // Call the onFinishDay callback to navigate back to start page
      onFinishDay();
    } catch (error) {
      console.error('Error finishing day:', error);
      setError('Failed to finish day');
    }
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="todo-page">
      <div className="todo-card">
        <h1 className="title">Green Productive</h1>
        
        {error && (
          <div className="error-message">
            {error}
            <button onClick={fetchTodos} className="retry-button">Retry</button>
          </div>
        )}
        
        <div className="header-row">
          <div className="date-info">
            <div className="day-name">{dayName}</div>
            <div className="date-number">{dayNumber}</div>
            <div className="month-name">{monthName}</div>
          </div>
          
          <div className="progression-section">
            <div className="progression-label">PROGRESSION</div>
            <ProgressBar progress={progress} />
            <div className="progress-stats">{completedCount}/{totalCount} tasks</div>
          </div>
        </div>

        <form onSubmit={addTodo} className="input-form">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Write your task here..."
            className="todo-input"
            disabled={loading}
            maxLength="200"
          />
          <button type="submit" className="add-button" disabled={loading || !inputText.trim()}>
            {loading ? 'Adding...' : 'ADD'}
          </button>
        </form>

        <div className="todo-list">
          {todos.map(todo => (
            <div
              key={todo._id}
              className={`todo-item ${todo.completed ? 'completed' : ''}`}
              onClick={() => toggleTodo(todo._id)}
            >
              <span className="todo-text">{todo.text}</span>
              {todo.completed && <span className="check-mark">✓</span>}
            </div>
          ))}
          {todos.length === 0 && !error && (
            <div className="empty-state">
              <p>✨ No tasks yet. Add your first task above!</p>
            </div>
          )}
        </div>

        {todos.some(todo => todo.completed) && (
          <button className="finish-day-button" onClick={finishDay}>
            FINISH DAY
          </button>
        )}
      </div>
    </div>
  );
};

export default TodoPage;