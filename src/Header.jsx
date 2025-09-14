import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center bg-gradient-to-br from-purple-900 via-indigo-900 to-fuchsia-800 text-white overflow-hidden"
    >
      {/* Animated Blurry Gradient Orbs */}
      <motion.div
        animate={{ scale: [1, 1.13, 1], opacity: [0.4, 0.7, 0.4], rotate: [0, 120, 0] }}
        transition={{ duration: 13, repeat: Infinity }}
        className="absolute w-[500px] h-[500px] bg-pink-400/40 rounded-full blur-[110px] top-[-100px] left-[-120px] z-1"
      />
      <motion.div
        animate={{ scale: [1, 1.23, 1], opacity: [0.3, 0.6, 0.3], rotate: [0, 60, 0] }}
        transition={{ duration: 14, repeat: Infinity, delay: 3 }}
        className="absolute w-[700px] h-[700px] bg-blue-400/30 rounded-full blur-[130px] top-[80px] right-[-180px] z-1"
      />
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.2, 0.5, 0.2], rotate: [0, 180, 0] }}
        transition={{ duration: 16, repeat: Infinity, delay: 5 }}
        className="absolute w-[420px] h-[420px] bg-yellow-400/25 rounded-full blur-[90px] bottom-[110px] left-[190px] z-1"
      />

      {/* Floating Stars */}
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0.5, scale: 0.7 }}
          animate={{
            y: [0, Math.random() * 70, 0],
            x: [0, Math.random() * 40, 0],
            opacity: [0.5, 0.9, 0.5],
            scale: [0.7, 1, 0.7]
          }}
          transition={{ duration: 10 + i, repeat: Infinity, delay: i * 0.6 }}
          className="absolute w-1.5 h-1.5 bg-white rounded-full shadow-lg"
          style={{ top: `${20 + i * 45}px`, left: `${80 + i * 80}px` }}
        />
      ))}

      {/* Glowing Light Behind Content */}
      <div className="absolute inset-0 flex justify-center items-center z-0 pointer-events-none">
        <div className="w-[420px] h-[420px] bg-gradient-to-tr from-pink-400 via-purple-500 to-indigo-600 rounded-3xl filter blur-3xl opacity-40" />
      </div>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="relative z-10 max-w-3xl px-10 pt-12 pb-16 bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl mx-4"
      >
        <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-fuchsia-400 to-cyan-300 text-5xl md:text-6xl font-black tracking-tight mb-7 drop-shadow-xl">
          ✈️ Explore the World<br />
          <span className="text-3xl md:text-4xl block mt-1 text-white/80 font-semibold drop-shadow">
            with Your AI Travel Assistant
          </span>
        </h1>
        <p className="text-lg md:text-2xl mb-9 text-white/85 font-normal drop-shadow transition">
          Plan the perfect adventure with smart recommendations, stunning AI-powered itineraries, local insights,<br />
          and real-time safety tips. Travel smarter, not harder!
        </p>
        <motion.button
          whileHover={{ scale: 1.07, backgroundColor: "#c026d3" }}
          whileTap={{ scale: 0.97 }}
          className="bg-gradient-to-r from-fuchsia-500 via-yellow-400 to-pink-400 text-white px-12 py-4 rounded-full font-extrabold shadow-2xl hover:from-fuchsia-400 hover:to-yellow-300 transition-all text-lg tracking-wider"
          onClick={() => navigate("/GetStarted")}
        >
          Get Started Now
        </motion.button>
      </motion.div>

      {/* Airplane Floating Animation */}
      <motion.img
        src="https://img.icons8.com/ios-filled/100/ffffff/airplane-take-off.png"
        alt="Airplane"
        className="absolute w-24 top-24 left-14 drop-shadow-2xl"
        animate={{ x: [0, 120, 0], y: [0, -18, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      {/* Travel Icons */}
      <motion.img
        src="https://img.icons8.com/color/96/compass--v1.png"
        alt="Compass"
        className="absolute w-16 top-40 right-36 opacity-85"
        animate={{ scale: [1, 1.13, 1], y: [0, 42, 0], rotate: [0, 23, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.img
        src="https://img.icons8.com/color/96/globe--v2.png"
        alt="Globe"
        className="absolute w-14 bottom-36 left-32"
        animate={{ rotate: [0, 19, 0], y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, delay: 3 }}
      />
    </section>
  );
};

export default Hero;
