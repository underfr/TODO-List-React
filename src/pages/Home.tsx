import { useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import type { Todo } from "../types";
import { TodoRow } from "../components/TodoRow";

export function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");
  const [message, setMessage] = useState("");

  function addTodo(title: string) {
    const newTodo = { id: Date.now(), title, completed: false };
    if (title === "") {
      setMessage("Veuillez remplir le titre");
    } else {
      setTodos((prevTodos) => [...prevTodos, newTodo]);
      setMessage("Tache ajoutée");
    }
  }

  function deleteTodo(id: number) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  function toggleTodo(id: number) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function editTodo(id: number, newTitle: string) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, title: newTitle } : todo
      )
    );
  }

  const rows = todos.map((todo) => (
    <TodoRow
      key={todo.id}
      id={todo.id}
      title={todo.title}
      completed={todo.completed}
      editTodo={editTodo}
      deleteTodo={deleteTodo}
      toggleTodo={toggleTodo}
    />
  ));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <div className="w-full max-w-lg bg-white shadow-md rounded-xl p-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          Ma Todo App
        </h1>

        {/* Formulaire d'ajout */}
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Entrer une nouvelle tâche..."
            value={newTodo}
            onChange={setNewTodo}
          />
          <Button content="Ajouter" action={() => addTodo(newTodo)} />
        </div>

        {message && (
          <div className="text-sm text-gray-500 text-center">{message}</div>
        )}
      </div>

      {/* Table / Liste des todos */}
      <div className="w-full max-w-lg overflow-hidden rounded-xl shadow-lg bg-white">
        <table className="w-full table-auto">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-gray-600 uppercase text-sm">
                Tâche
              </th>
              <th className="px-4 py-2 text-gray-600 uppercase text-sm">
                Modifier
              </th>
              <th className="px-4 py-2 text-gray-600 uppercase text-sm">
                Supprimer
              </th>
              <th className="px-4 py-2 text-gray-600 uppercase text-sm">
                Done
              </th>
            </tr>
          </thead>
          <tbody>{rows}</tbody>
        </table>
      </div>
    </div>
  );
}
