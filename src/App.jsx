import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  function addTask(){
    if (input.trim() === "") return;
    setTasks([...tasks, {texto: input, estado: "pendiente"}]);
    setInput("");
  }

  function deleteTask(index){
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  }

  function toggleTask(index){
    const nuevaLista = tasks.map((task, i) => {
      if (i === index) {
        return { ...task, estado: task.estado === "pendiente" ? "completada" : "pendiente" };
      }else {
        return task;
      }
    });
    setTasks(nuevaLista);
  }
  
  return (
    <div>
      <h1>Mi Lista de Tareas</h1>

      <input
        type="text"
        placeholder="Escribe una tarea"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTask}>
        Agregar
      </button>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task.texto}
            <button onClick={() => deleteTask(index)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
