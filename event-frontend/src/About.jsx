import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 px-6 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-6xl mx-auto space-y-16"
      >
        {/* Title */}
        <div className="text-center">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-pink-400 to-purple-400 text-transparent bg-clip-text mb-4">
            About Us
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Discover the story behind <span className="font-semibold text-pink-400">DRESTEIN</span> and the institution that makes it all possible.
          </p>
        </div>

        {/* Saveetha College Section */}
        <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl shadow-lg shadow-pink-900/30 text-center">
          <h2 className="text-3xl font-semibold mb-4 text-pink-400">
            Saveetha Engineering College
          </h2>
          <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Established with a vision to provide world-class technical education, Saveetha Engineering College stands as a beacon of innovation and excellence in the field of engineering and technology.
            <br /><br />
            Located in the serene campus of Saveetha Nagar, Sriperumbadur Taluk, our institution nurtures young minds and shapes future engineers who contribute significantly to society and industry.
            <br /><br />
            With state-of-the-art facilities, experienced faculty, and a commitment to holistic development, we provide an environment where students can explore, innovate, and excel in their chosen fields.
          </p>

          <div className="flex justify-center gap-10 mt-10 text-center">
            <div>
              <h3 className="text-4xl font-bold text-pink-400">15+</h3>
              <p className="text-gray-300">Years of Excellence</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-pink-400">5000+</h3>
              <p className="text-gray-300">Students</p>
            </div>
          </div>
        </div>

        {/* DRESTEIN FEST Section */}
        <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl shadow-lg shadow-purple-900/30">
          <h2 className="text-3xl font-semibold text-center mb-8 text-pink-400">
            DRESTEIN College Fest — Where Innovation Meets Celebration
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-white/5 rounded-2xl shadow-md shadow-pink-900/20 text-center"
            >
              <span className="text-5xl mb-4 block">🎯</span>
              <h3 className="text-xl font-semibold mb-2 text-pink-300">Technical Events</h3>
              <p className="text-gray-300 text-sm">
                Coding competitions, hackathons, robotics challenges, and technical paper presentations that showcase innovation and technical prowess.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-white/5 rounded-2xl shadow-md shadow-pink-900/20 text-center"
            >
              <span className="text-5xl mb-4 block">🎭</span>
              <h3 className="text-xl font-semibold mb-2 text-pink-300">Cultural Programs</h3>
              <p className="text-gray-300 text-sm">
                Dance competitions, music performances, drama, fashion shows, and art exhibitions celebrating creativity and cultural diversity.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-white/5 rounded-2xl shadow-md shadow-pink-900/20 text-center"
            >
              <span className="text-5xl mb-4 block">🏆</span>
              <h3 className="text-xl font-semibold mb-2 text-pink-300">Competitions</h3>
              <p className="text-gray-300 text-sm">
                Inter-college competitions, sports events, quiz contests, and various challenges with exciting prizes and recognition.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
