"use client";
import { useState, useEffect } from 'react';

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await fetch('/api/todos');
    const data = await res.json();
    setTodos(data);
  };

  const addTodo = async () => {
    if (!input.trim()) { return; }

    const res = await fetch('/api/todos', {
      method: 'POST',
      body: JSON.stringify({ text: input }),
    });
    const newTodo = await res.json();
    setTodos([...todos, newTodo]);
    setInput("");
  };

  const deleteTodo = async (id) => {
    await fetch('/api/todos', {
      method: 'DELETE',
      body: JSON.stringify({ id }),
    });
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex flex-col items-center p-10">
        <h1 className="text-3xl font-bold mb-6">Todo List</h1>
        <div className="flex mb-6">

          <input
            type="text"
            placeholder="Write a task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="border border-gray-300 p-2 rounded-l-md focus:outline-none"
          />

          <button
            onClick={addTodo}
            className="bg-blue-500 text-white px-4 rounded-r-md hover:bg-blue-600"
          >
            Add Task
          </button>
        </div>

        <ul className="">
          {todos.map(todo => (
            <li
              key={todo.id}
              className="flex justify-between items-center bg-white p-3 mb-2 rounded shadow"
            >
              <span>{todo.text}</span>
              <button onClick={() => deleteTodo(todo.id)}
                className="text-red-500 hover:text-red-700 font-semibold"
              >
                Delete

              </button>

            </li>
          ))}
        </ul>


      </div>

    </>
  )
}