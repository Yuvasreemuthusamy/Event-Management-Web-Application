import React from "react";
import { motion } from "framer-motion";
import CountdownTimer from "./CountdownTimer";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] flex flex-col items-center justify-center text-white p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-purple-400 text-transparent bg-clip-text">
          SEC-2025
        </h1>
        <h2 className="text-2xl text-gray-300 mb-2">
          DREAM • DESIGN • COMPETE • WIN
        </h2>
        <p className="text-gray-400 mb-6">
          16th National Level Inter Collegiate Technical & Management Fest
        </p>

        {/* Countdown Timer */}
        <div className="my-10">
          <CountdownTimer targetDate="2025-11-15T08:00:00" />
        </div>

        <button
          onClick={() => (window.location.href = "/signup")}
          className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold hover:scale-110 transition-transform shadow-xl shadow-pink-500/30"
        >
          Register Now
        </button>
      </motion.div>

      {/* About Preview Section */}
      <div className="max-w-4xl mt-20 text-center">
        <p className="text-gray-300 leading-relaxed">
          A premier technical festival bringing together the brightest minds in
          technology, innovation, and creativity for an unforgettable
          experience.
        </p>
      </div>

      {/* Feature Section */}
      <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-6xl text-center">
        {[
          {
            title: "The Innovation Hub",
            desc: "Showcase cutting-edge projects and breakthrough technologies.",
          },
          {
            title: "Learning Platform",
            desc: "Workshops, seminars, and hands-on sessions with industry experts.",
          },
          {
            title: "Networking Zone",
            desc: "Connect with like-minded individuals and professionals.",
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl hover:shadow-pink-500/30 transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold text-pink-300 mb-3">
              {item.title}
            </h3>
            <p className="text-gray-400">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Home;
