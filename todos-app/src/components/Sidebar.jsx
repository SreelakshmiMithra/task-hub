export default function Sidebar({ todos, selectedTodoId, onSelect }) {
  return (
    <aside className="w-64 bg-gray-100 p-4 overflow-y-auto">
      <h2 className="text-lg font-bold mb-4">Your Todos</h2>
      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            className={`p-2 rounded mb-2 cursor-pointer ${
              todo.id === selectedTodoId ? "bg-blue-300" : "bg-white hover:bg-gray-200"
            }`}
            onClick={() => onSelect(todo)}
          >
            {todo.title}
          </li>
        ))}
      </ul>
    </aside>
  );
}

