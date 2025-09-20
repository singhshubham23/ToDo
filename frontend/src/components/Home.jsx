import React, { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Home = ({ setToken }) => {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newTodo, setNewTodo] = useState("");
  const navigateTo = useNavigate();

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        setLoading(true);
        const response = await api.get("/todos/fetch");
        setTodos(response.data.todos);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  const todoCreate = async () => {
    if (!newTodo.trim()) return;
    try {
      const response = await api.post("/todos/create", {
        text: newTodo,
        completed: false,
      });
      setTodos([...todos, response.data.newTodo]);
      setNewTodo("");
    } catch (err) {
      setError(err.message);
    }
  };

  const todoStatus = async (id) => {
    const todo = todos.find((t) => t._id === id);
    try {
      const response = await api.put(`/todos/update/${id}`, {
        ...todo,
        completed: !todo.completed,
      });
      setTodos(todos.map((t) => (t._id === id ? response.data.todo : t)));
    } catch {
      setError("Failed to update ToDo status");
    }
  };

  const todoDelete = async (id) => {
    try {
      await api.delete(`/todos/delete/${id}`);
      setTodos(todos.filter((todo) => todo._id !== id));
    } catch {
      setError("Failed to delete ToDo");
    }
  };

  const logout = async () => {
    try {
      await api.get("/user/logout");
      toast.success("Logged out successfully");
      localStorage.removeItem("jwt");
      setToken(null);
      navigateTo("/login");
    } catch {
      toast.error("Failed to log out");
    }
  };

  const remainingTodos = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 space-y-5">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-gray-800">
          ToDo App
        </h1>

        {/* Input + Button */}
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Enter your task..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                todoCreate();
              }
            }}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={todoCreate}
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 transition"
          >
            Add
          </button>
        </div>

        {loading ? (
          <div className="text-center">
            <span className="font-semibold text-gray-500">Loading...</span>
          </div>
        ) : error ? (
          <div>
            <span className="font-semibold text-red-500">{error}</span>
          </div>
        ) : (
          <ul className="space-y-5">
            {todos.map((todo, index) => (
              <li
                key={todo._id || index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => todoStatus(todo._id)}
                    className="h-5 w-5 text-indigo-600 rounded focus:ring-indigo-500"
                  />
                  <span
                    className={`${
                      todo.completed
                        ? "line-through text-gray-500"
                        : "font-bold text-gray-700"
                    }`}
                  >
                    {todo.text}
                  </span>
                </div>
                <button
                  onClick={() => todoDelete(todo._id)}
                  className="text-red-500 hover:text-red-700 transition"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="pt-5 border-t space-y-5">
          <p className="text-gray-600 text-lg text-center">
            {remainingTodos} ToDos Remaining
          </p>
          <button
            onClick={logout}
            className="w-full px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
          >
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
