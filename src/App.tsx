import { useState, useEffect } from "react";

import type { Todo, Filter } from "./types";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState<Filter>("all");

  const activeCount = todos.filter(todo => !todo.completed).length

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos])

  const addTodo = (text: string) => {
    setTodos([...todos, { id: crypto.randomUUID(), text, completed: false }]);
  }

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed
    if (filter === "completed") return todo.completed
    return true;
  })

  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-white rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-4 text-center">To-Do List</h1>
      <p className="mb-2 text-gray-600 text-center">
        {
          todos.length === 0
            ? "Задач нет:("
            : activeCount === 0
              ? "Все задачи выполнены :)"
              : `Осталось ${activeCount} ${activeCount === 1 ? "задача" : "задачи"}`
        }
      </p>
      <TodoFilter currentFilter={filter} setFilter={setFilter} />
      <TodoForm onAdd={addTodo} />
      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  )
}

export default App
