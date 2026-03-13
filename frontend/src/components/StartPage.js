import React from 'react';
import './StartPage.css';

const StartPage = ({ onStart }) => {
  const date = new Date();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  const dayName = days[date.getDay()];
  const monthName = months[date.getMonth()];
  const dayNumber = date.getDate();

  return (
    <div className="start-page">
      <div className="start-card">
        <h1 className="title">Green Productive</h1>
        
        <div className="date-container">
          <div className="day-name">{dayName}</div>
          <div className="date-number">{dayNumber}</div>
          <div className="month-name">{monthName}</div>
        </div>
        
        <div className="todo-placeholder">To-do</div>
        
        <button className="start-button" onClick={onStart}>
          START
        </button>
      </div>
    </div>
  );
};

export default StartPage;