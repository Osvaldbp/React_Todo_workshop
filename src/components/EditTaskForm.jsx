import {useState, useEffect} from 'react';

const EditTaskForm = ({ task, onUpdateTask, onCancel }) => {
    const [title, setTitle] = useState(task?.title  || "");
    const [description, setDescription] = useState(task?.description  || "");
    const [dueDate, setDueDate] = useState(task?.dueDate  || "");
    const [assignedTo, setAssignedTo] = useState(task?.assignedTo  || "");

    useEffect(() => {
        setTitle(task.title || "");
        setDescription(task.description || "");
        setDueDate(task.dueDate || "");
        setAssignedTo(task.assignedTo || "");
    }, [task]);

    if (!task) {
        return null; 
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdateTask({
            title,
            description,
            dueDate,
            assignedTo
        });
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
            <button type="submit">Update Task</button>
            <button type="button" onClick={onCancel}>
                Cancel
            </button>
        </form>
    );
};

export default EditTaskForm;