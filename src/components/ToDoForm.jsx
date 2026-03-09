import React, { useState } from 'react';
import './ToDoForm.css';

const ToDoForm = ({ tasks, setTasks }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [assignedTo, setAssignedTo] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const newTask = {
            title,
            description,
            dueDate,
            assignedTo,
        };

        setTasks((prevTasks) => [...prevTasks, newTask]);
        setTitle('');
        setDescription('');
        setDueDate('');
        setAssignedTo('');
    };

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title"
                required
            />
            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description"
                rows={3}
            />
            <div className="form-row">

                <div className="form-group">
                    <label className="date-label">Due Date:</label>
                    <input
                        type="date"
                        className="date-input"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label className="assigned-label">Assigned To</label>
                    <input
                        type="text"
                        className="assigned-input"
                        value={assignedTo}
                        onChange={(e) => setAssignedTo(e.target.value)}
                        placeholder="--Select person--"
                    />
                </div>
                </div>
            <button type="submit">Add Task</button>
        </form>
    );
};

export default ToDoForm;