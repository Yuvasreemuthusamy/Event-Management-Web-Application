import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="bg-gradient-to-r from-purple-800 to-pink-600 text-white py-4 shadow-lg">
    <div className="container mx-auto flex justify-between items-center px-6">
      <h1 className="text-2xl font-bold tracking-wider">DRESTEIN</h1>
      <div className="space-x-6 font-semibold">
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>
        <Link to="/about">About</Link>
        <Link to="/login">Login</Link>
      </div>
    </div>
  </nav>
);

export default Navbar;
