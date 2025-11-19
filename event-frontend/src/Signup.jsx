import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSignup = () => {
    localStorage.setItem("loggedIn", "true");
    const fromEvent = location.state?.fromEvent;

    if (fromEvent) {
      // Go back to the event after signup
      navigate("/event-details", { state: { event: fromEvent, justRegistered: true } });
    } else {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center text-white">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl shadow-lg w-96 text-center">
        <h2 className="text-3xl font-bold mb-6">Sign Up</h2>
        <input type="text" placeholder="Name" className="w-full p-3 mb-4 bg-transparent border border-gray-400 rounded-lg" />
        <input type="email" placeholder="Email" className="w-full p-3 mb-4 bg-transparent border border-gray-400 rounded-lg" />
        <input type="password" placeholder="Password" className="w-full p-3 mb-4 bg-transparent border border-gray-400 rounded-lg" />
        <button onClick={handleSignup} className="w-full bg-pink-600 py-2 rounded-lg font-semibold hover:opacity-90">
          Sign Up
        </button>
        <p className="mt-4 text-sm">
          Already registered?{" "}
          <Link to="/login" state={location.state} className="text-pink-400 font-semibold">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
