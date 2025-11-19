import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = () => {
    localStorage.setItem("loggedIn", "true");
    const fromEvent = location.state?.fromEvent;

    if (fromEvent) {
      // Go back to the event and auto-register
      navigate("/event-details", { state: { event: fromEvent, justRegistered: true } });
    } else {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 flex items-center justify-center text-white">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl shadow-lg w-96 text-center">
        <h2 className="text-3xl font-bold mb-6">Login</h2>
        <input type="email" placeholder="Email" className="w-full p-3 mb-4 bg-transparent border border-gray-400 rounded-lg" />
        <input type="password" placeholder="Password" className="w-full p-3 mb-4 bg-transparent border border-gray-400 rounded-lg" />
        <button onClick={handleLogin} className="w-full bg-pink-600 py-2 rounded-lg font-semibold hover:opacity-90">
          Login
        </button>
        <p className="mt-4 text-sm">
          Don’t have an account?{" "}
          <Link to="/signup" state={location.state} className="text-pink-400 font-semibold">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
