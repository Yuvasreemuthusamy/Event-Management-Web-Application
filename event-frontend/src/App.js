import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Events from "./Events";
import About from "./About";
import Login from "./Login";
import Signup from "./Signup";
import Navbar from "./Navbar";
import EventDetails from "./EventDetails";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/event-details" element={<EventDetails />} /> {/* ✅ important */}
      </Routes>
    </Router>
  );
}

export default App;
