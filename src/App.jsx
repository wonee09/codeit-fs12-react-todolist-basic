import { useState } from 'react';
import './App.css';
import styles from './App.module.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import SortButtons from './components/SortButtons';

function App() {
  const [todos, setTodos] = useState([]);
  const [sortOrder, setSortOrder] = useState('newest');

  const handleAdd = (title) => {
    const newTodo = {
      id: Date.now(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos([...todos, newTodo]);
  };

  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleEdit = (id, newTitle) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, title: newTitle } : todo
      )
    );
  };

  const sortTodos = (todoList) => {
    return [...todoList].sort((a, b) => {
      if (sortOrder === 'newest') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return new Date(a.createdAt) - new Date(b.createdAt);
    });
  };

  const incompleteTodos = sortTodos(todos.filter((todo) => !todo.completed));
  const completedTodos = sortTodos(todos.filter((todo) => todo.completed));

  return (
    <div className={styles.container}>
      <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Todo List</h1>
      <TodoForm onAdd={handleAdd} />
      <SortButtons sortOrder={sortOrder} onSortChange={setSortOrder} />

      <h2 style={{ marginBottom: '10px' }}>할일 목록</h2>
      <TodoList todos={incompleteTodos} onToggle={handleToggle} onDelete={handleDelete} onEdit={handleEdit} />

      <h2 style={{ marginTop: '20px', marginBottom: '10px' }}>완료 목록</h2>
      <TodoList todos={completedTodos} onToggle={handleToggle} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
}

export default App;
