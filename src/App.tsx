import { useState } from "react"

import type { Todo } from "./types"

import TodoForm from "./components/TodoForm"

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = (text: string) => {
    const newTodo = { id: crypto.randomUUID(), text, completed: false };
    console.log(newTodo);
    setTodos([...todos, newTodo]);
    console.log(todos);
  }
  return (
    <>
      <h1>To-Do List</h1>
      <TodoForm onAdd={addTodo} />
    </>
  )
}

export default App
