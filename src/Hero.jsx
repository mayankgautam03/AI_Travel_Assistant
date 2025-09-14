import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center text-center text-white bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-3xl px-4"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
          Explore the World with AI ✈️
        </h2>
        <p className="text-lg md:text-xl mb-6">
          Personalized trip planning, food suggestions, and travel tips for
          anywhere in the world.
        </p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="bg-yellow-400 text-black px-8 py-3 rounded-full font-bold shadow-lg hover:bg-yellow-300 transition"
        >
          Get Started
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;
