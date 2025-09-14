import React from "react";
import { motion } from "framer-motion";

const Features = () => {
  const features = [
    "🗓️ Trip Planner",
    "🏞️ Places to Visit",
    "🚖 Travel & Transport Costs",
    "🛡️ Safety Tips",
    "🍲 Food & Local Dishes",
    "🌐 Multi-City Support",
  ];

  return (
    <section id="features" className="py-20 bg-gray-100 text-center">
      <h2 className="text-4xl font-bold mb-10">✨ Special Features</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto">
        {features.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="bg-white p-8 rounded-2xl shadow-xl text-lg font-medium"
          >
            {item}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
