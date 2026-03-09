import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar';
import TopNavbar from './components/TopNavbar';
import ToDoForm from './components/ToDoForm';
import ToDoList from './components/ToDoList';

function App() {
  const [tasks, setTasks] = useState([]);

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <>
      <TopNavbar />
      <Navbar />
      <main className="app-content">
        <ToDoForm tasks={tasks} setTasks={setTasks} />
        <ToDoList tasks={tasks} onDeleteTask={deleteTask} />
      </main>
    </>
  );
}

export default App
