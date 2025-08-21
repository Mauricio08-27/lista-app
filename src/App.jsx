import { useState } from 'react';
import './App.css'; // Importa el archivo de estilos
function App() {
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState([]); // Nuevo estado para la lista de tareas

  const handleSubmit = (e) => {
    e.preventDefault();

    if (inputValue.trim() === '') return; // Evita agregar tareas vacías

    const newTodo = {
    id: Date.now(), // Un ID único (usando fecha actual)
    text: inputValue,
    completed: false,
  };

  setTodos([...todos, newTodo]); // Agrega el nuevo objeto al arreglo

  setInputValue(''); // Limpia el input después de "enviar"
  };

  const handleDelete = (id) => {
  const newTodos = todos.filter((todo) => todo.id !== id);
  setTodos(newTodos);
};

  const handleComplete = (id) => {
  const newTodos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  setTodos(newTodos);
};
  return (
    <div className='todo-container'>
      <h1>Mi Lista de Tareas</h1>
        <form className="todo-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Escribe una nueva tarea..." value={inputValue}
          onChange={(e) => setInputValue(e.target.value)} />
        <button type="submit">Agregar Tarea</button>
      </form>

      <div>
  <ul className="todo-list">
    {todos.map((todo) => (
      <li key={todo.id}>
        <span className={`todo-text ${todo.completed ? 'completed' : ''}`}
              >{todo.text}</span>
        <button className="complete-button" onClick={() => handleComplete(todo.id)}>Completar</button>
        <button className="delete-button" onClick={() => handleDelete(todo.id)}>Eliminar</button>
      </li>
    ))}
  </ul>
</div>
</div>
  );
}

export default App;
