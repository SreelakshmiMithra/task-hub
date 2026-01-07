import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import TodoModal from "../components/TodoModal";
import { getTodos, addTodo, updateTodo, deleteTodo } from "../services/todo.services";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [newTodo, setNewTodo] = useState("");

  const fetchTodos = async () => {
    const data = await getTodos();
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAdd = async () => {
    if (!newTodo.trim()) return;
    await addTodo({ title: newTodo, completed: false });
    setNewTodo("");
    fetchTodos();
  };

  const handleUpdate = async (todo) => {
    await updateTodo(todo.id, { title: todo.title, completed: todo.completed });
    fetchTodos();
  };

  const handleToggleStatus = (todo) =>
    handleUpdate({ ...todo, completed: !todo.completed });

  const handleDelete = async (todo) => {
    await deleteTodo(todo.id);
    setSelectedTodo(null);
    fetchTodos();
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-100 to-gray-200">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar
          todos={todos}
          selectedTodoId={selectedTodo?.id}
          onSelect={setSelectedTodo}
        />

        <main className="flex-1 p-6">
          <div className="mb-6 flex gap-2">
            <input
              type="text"
              placeholder="What’s your next task?"
              className="flex-1 px-4 py-2 rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
            />
            <button
              onClick={handleAdd}
              className="px-6 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-600"
            >
              Add
            </button>
          </div>

          {selectedTodo ? (
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h2
                className={`text-2xl font-bold mb-4 ${
                  selectedTodo.completed
                    ? "line-through text-gray-400"
                    : ""
                }`}
              >
                {selectedTodo.title}
              </h2>

              <div className="flex gap-3">
                <button
                  onClick={() => handleToggleStatus(selectedTodo)}
                  className="px-4 py-1 rounded bg-green-500 text-white hover:bg-green-600"
                >
                  {selectedTodo.completed ? "Undo" : "Complete"}
                </button>

                <button
                  onClick={() => setModalOpen(true)}
                  className="px-4 py-1 rounded bg-yellow-400 text-white hover:bg-yellow-500"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(selectedTodo)}
                  className="px-4 py-1 rounded bg-red-500 text-white hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-center mt-20">
              Select a todo to view details
            </p>
          )}
        </main>
      </div>

      <Footer />

      {modalOpen && selectedTodo && (
        <TodoModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          todo={selectedTodo}
          onSave={handleUpdate}
        />
      )}
    </div>
  );
}
