import React, { useState } from 'react';
import StartPage from './components/StartPage';
import TodoPage from './components/TodoPage';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('start');

  const handleStart = () => {
    setCurrentPage('todo');
  };

  const handleFinishDay = () => {
    setCurrentPage('start');
  };

  return (
    <div className="app">
      {currentPage === 'start' ? (
        <StartPage onStart={handleStart} />
      ) : (
        <TodoPage onFinishDay={handleFinishDay} />
      )}
    </div>
  );
}

export default App;