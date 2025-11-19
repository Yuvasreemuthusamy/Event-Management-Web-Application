import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Events = () => {
  const navigate = useNavigate();
  const [selectedDept, setSelectedDept] = useState("All");

  const events = [
    { id: 1, dept: "AI&DS", category: "Technical", title: "AI Code Clash", date: "2025-11-10", session: "Forenoon (FN)", venue: "Lab 302", type: "Team of 2", fees: 150, description: "A coding battle using AI and ML challenges." },
    { id: 2, dept: "AI&DS", category: "Non-Technical", title: "Mind Maze", date: "2025-11-11", session: "Afternoon (AN)", venue: "AI Seminar Hall", type: "Team of 3", fees: 100, description: "Problem-solving fun quiz focused on logic and patterns." },
    { id: 3, dept: "AI&DS", category: "Workshop", title: "AI in Healthcare", date: "2025-11-11", session: "Afternoon (AN)", venue: "Auditorium", type: "Individual", fees: 200, description: "Hands-on workshop on using AI models in medical imaging." },
    { id: 4, dept: "IT", category: "Non-Technical", title: "Tech Quiz", date: "2025-11-09", session: "Afternoon (AN)", venue: "IT Seminar Hall", type: "Team of 3", fees: 100, description: "Quiz competition testing your tech & logic skills." },
    { id: 5, dept: "IT", category: "Technical", title: "Debug Masters", date: "2025-11-08", session: "Forenoon (FN)", venue: "IT Lab 2", type: "Team of 2", fees: 100, description: "Fix broken code faster than others to win." },
    { id: 6, dept: "IT", category: "Workshop", title: "Cybersecurity 101", date: "2025-11-13", session: "Forenoon (FN)", venue: "IT Lab 2", type: "Individual", fees: 100, description: "Learn the fundamentals of cybersecurity and ethical hacking." },
    { id: 7, dept: "Civil", category: "Workshop", title: "Structural Design using STAAD Pro", date: "2025-11-07", session: "Afternoon (AN)", venue: "Civil Lab", type: "Individual", fees: 250, description: "Workshop on structural analysis using STAAD Pro software." },
    { id: 8, dept: "Civil", category: "Technical", title: "Build It Right", date: "2025-11-07", session: "Forenoon (FN)", venue: "Civil Drawing Hall", type: "Team of 2", fees: 100, description: "Structural design challenge for aspiring civil engineers." },
    { id: 9, dept: "Civil", category: "Non-Technical", title: "Model Expo", date: "2025-11-11", session: "Afternoon (AN)", venue: "Workshop Area", type: "Team of 2", fees: 150, description: "Showcase your creativity with architectural models." },
    { id: 10, dept: "Mechanical", category: "Technical", title: "CAD Modelling Challenge", date: "2025-11-09", session: "Forenoon (FN)", venue: "Mech Lab 1", type: "Team of 2", fees: 150, description: "Design a 3D mechanical model using SolidWorks or AutoCAD." },
    { id: 11, dept: "Mechanical", category: "Non-Technical", title: "Robo Soccer", date: "2025-11-10", session: "Afternoon (AN)", venue: "Main Ground", type: "Team of 3", fees: 300, description: "A fun mechanical and control-based robot soccer match." },
    { id: 12, dept: "Mechanical", category: "Workshop", title: "3D Printing Workshop", date: "2025-11-13", session: "Forenoon (FN)", venue: "Fab Lab", type: "Individual", fees: 200, description: "Explore modern additive manufacturing with 3D printing." },
    { id: 13, dept: "MBA", category: "Workshop", title: "Leadership & Strategy Workshop", date: "2025-11-13", session: "Forenoon (FN)", venue: "Auditorium", type: "Individual", fees: 200, description: "Workshop on leadership, teamwork and strategic thinking." },
    { id: 14, dept: "MBA", category: "Technical", title: "Data Analytics Pitch", date: "2025-11-11", session: "Forenoon (FN)", venue: "MBA Hall A", type: "Team of 2", fees: 200, description: "Analyze data and pitch your business insights." },
    { id: 15, dept: "MBA", category: "Non-Technical", title: "Market Mavericks", date: "2025-11-12", session: "Afternoon (AN)", venue: "MBA Seminar Hall", type: "Individual", fees: 200, description: "Marketing strategy game testing creativity and presentation." },
  ];

  const filteredEvents = selectedDept === "All" ? events : events.filter(e => e.dept === selectedDept);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white p-10">
      <h1 className="text-4xl font-bold text-center mb-10 bg-gradient-to-r from-pink-400 to-purple-400 text-transparent bg-clip-text">
        Explore Events
      </h1>

      {/* Department Filter */}
      <div className="flex justify-center mb-8">
        <select
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
          className="p-3 rounded-lg text-black font-semibold"
        >
          <option value="All">All Departments</option>
          <option value="AI&DS">AI & DS</option>
          <option value="IT">Information Technology</option>
          <option value="Civil">Civil</option>
          <option value="Mechanical">Mechanical</option>
          <option value="MBA">MBA</option>
        </select>
      </div>

      {/* Display Events */}
      {["Technical", "Non-Technical", "Workshop"].map(category => (
        <div key={category} className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-pink-400 border-b border-pink-500 pb-2">{category} Events</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {filteredEvents.filter(e => e.category === category).map(event => (
              <div key={event.id} className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300">
                <h3 className="text-xl font-semibold text-pink-300 mb-2">{event.title}</h3>
                <p className="text-gray-300 text-sm mb-1">🏫 <strong>{event.dept}</strong></p>
                <p className="text-gray-300 text-sm mb-1">📅 {event.date} • {event.session}</p>
                <p className="text-gray-400 mb-3">{event.description}</p>

                <button
                  onClick={() => {
                    localStorage.setItem("selectedEvent", JSON.stringify(event));
                    navigate("/event-details");
                  }}
                  className="px-6 py-2 rounded-full font-semibold w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-110 transition-transform"
                >
                  More Details
                </button>
              </div>
            ))}
            {filteredEvents.filter(e => e.category === category).length === 0 && (
              <p className="text-gray-400 italic">No events found here.</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Events;
