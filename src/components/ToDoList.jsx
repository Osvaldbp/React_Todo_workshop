import React from 'react';
import './ToDoList.css';

const ToDoList = ({ tasks, onDeleteTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="todo-list-container">
        <div className="todo-list-empty">No tasks yet. Create one to get started!</div>
      </div>
    );
  }

  return (
    <div className="todo-list-container">
      <div className="todo-list">
        <h2>Tasks</h2>
        {tasks.map((task, index) => (
          <div key={index} className="todo-item">
            <div className="todo-header">
              <h3>{task.title}</h3>
              <span className="todo-date">{task.dueDate}</span>
              <button className="delete-btn" onClick={() => onDeleteTask(index)}>Delete</button>
            </div>
            <p className="todo-description">{task.description}</p>
            <p className="todo-assigned">Assigned to: {task.assignedTo || 'Unassigned'}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToDoList;
