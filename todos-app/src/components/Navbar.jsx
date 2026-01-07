import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../services/auth.services";

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/login");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <nav className="w-full bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold cursor-pointer" onClick={() => navigate("/todos")}>
        TaskHub Todos
      </h1>
      <div>
        {user ? (
          <button className="bg-red-500 px-3 py-1 rounded hover:bg-red-600" onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <button className="bg-green-500 px-3 py-1 rounded hover:bg-green-600" onClick={() => navigate("/login")}>
            Login
          </button>
        )}
      </div>
    </nav>
  );
}
