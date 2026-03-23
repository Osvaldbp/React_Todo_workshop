import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar';
import TopNavbar from './components/TopNavbar';
import ToDoForm from './components/ToDoForm';
import ToDoList from './components/ToDoList';
import EditTaskForm from './components/EditTaskForm';

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTaskIndex, setEditingTaskIndex] = useState(null);

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const editTask = (index) => {
    setEditingTaskIndex(index);
  };

  const updateTask = (updatedTask) => {
    setTasks(tasks.map((task, i) => (i === editingTaskIndex ? updatedTask : task)));
    setEditingTaskIndex(null);
  };

  const cancelEdit = () => {
    setEditingTaskIndex(null);
  }

  return (
    <>
      <TopNavbar />
      <Navbar />
      <main className="app-content">

        <ToDoForm tasks={tasks} setTasks={setTasks} />

        {editingTaskIndex !== null && tasks[editingTaskIndex] && (
          <EditTaskForm
            task={tasks[editingTaskIndex]}
            onUpdateTask={updateTask}
            onCancel={() => setEditingTaskIndex(null)}
          />
        )}
          <ToDoList 
          tasks={tasks} 
          onDeleteTask={deleteTask} 
          onEditTask={editTask} 
          />
        
      </main>
    </>
  );
}

export default App
