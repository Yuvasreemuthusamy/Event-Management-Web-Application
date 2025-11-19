import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const EventDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    // Get event from location.state or fallback to localStorage
    const storedEvent = location.state?.event || JSON.parse(localStorage.getItem("selectedEvent"));
    if (!storedEvent) {
      navigate("/events"); // Redirect if no event data
      return;
    }
    setEvent(storedEvent);

    const registrations = JSON.parse(localStorage.getItem("registrations")) || [];
    setIsRegistered(registrations.some(r => r.id === storedEvent.id));
  }, [location.state, navigate]);

  const handleRegister = () => {
    const isLoggedIn = localStorage.getItem("loggedIn") === "true";
    if (!isLoggedIn) {
      navigate("/login", { state: { fromEvent: event } });
      return;
    }

    const registrations = JSON.parse(localStorage.getItem("registrations")) || [];
    if (!registrations.some(r => r.id === event.id)) {
      registrations.push(event);
      localStorage.setItem("registrations", JSON.stringify(registrations));
      setIsRegistered(true);
      alert(`✅ Successfully registered for "${event.title}"!`);
    }
  };

  const handleCancel = () => {
    const registrations = JSON.parse(localStorage.getItem("registrations")) || [];
    const updatedRegs = registrations.filter(r => r.id !== event.id);
    localStorage.setItem("registrations", JSON.stringify(updatedRegs));
    setIsRegistered(false);
    alert(`⚠️ Registration cancelled for "${event.title}".`);
  };

  if (!event) return null; // Avoid rendering before event is set

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white flex flex-col items-center p-10">
      <div className="max-w-3xl bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
        <h1 className="text-4xl font-bold text-center mb-6 text-pink-400">{event.title}</h1>
        <div className="text-gray-300 space-y-3 mb-8">
          <p><strong>🏫 Department:</strong> {event.dept}</p>
          <p><strong>📚 Category:</strong> {event.category}</p>
          <p><strong>📅 Date:</strong> {event.date}</p>
          <p><strong>🕒 Session:</strong> {event.session}</p>
          <p><strong>📍 Venue:</strong> {event.venue}</p>
          <p><strong>👥 Type:</strong> {event.type}</p>
          <p><strong>💰 Fees:</strong> ₹{event.fees}</p>
          <p className="pt-3 text-gray-200">{event.description}</p>
        </div>

        <div className="flex justify-center gap-6">
          <button
            onClick={() => navigate("/events")}
            className="px-6 py-2 bg-gray-500 rounded-full hover:bg-gray-600 transition-transform hover:scale-105"
          >
            ← Back to Events
          </button>

          {!isRegistered && (
            <button
              onClick={handleRegister}
              className="px-8 py-2 rounded-full font-semibold bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-110 transition-transform"
            >
              Register Now
            </button>
          )}

          {isRegistered && (
            <>
              <button
                disabled
                className="px-8 py-2 rounded-full font-semibold bg-gray-600 cursor-not-allowed"
              >
                Registered
              </button>
              <button
                onClick={handleCancel}
                className="px-8 py-2 rounded-full font-semibold bg-red-600 hover:bg-red-700 transition-transform"
              >
                Cancel Registration
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
