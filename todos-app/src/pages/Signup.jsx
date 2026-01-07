import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signupUser } from "../services/auth.services";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signupUser(email, password);
      navigate("/todos");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500">
      <form
        onSubmit={handleSubmit}
        className="backdrop-blur-lg bg-white/20 p-8 rounded-2xl shadow-2xl w-96 border border-white/30"
      >
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Create Account ✨
        </h1>

        {error && (
          <p className="bg-red-500/20 text-red-100 p-2 rounded mb-4 text-sm">
            {error}
          </p>
        )}

        <input
          type="email"
          placeholder="Email address"
          className="w-full mb-4 px-4 py-2 rounded-lg bg-white/80 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-6 px-4 py-2 rounded-lg bg-white/80 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold hover:scale-105 transition-transform"
        >
          Signup
        </button>

        <p className="mt-4 text-center text-sm text-white/80">
          Already have an account?{" "}
          <Link to="/login" className="text-white font-semibold underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
