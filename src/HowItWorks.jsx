import React from "react";
import { motion } from "framer-motion";

const HowItWorks = () => {
  const steps = [
    "1️⃣ User enters a location and trip details.",
    "2️⃣ AI generates itinerary, travel options, food & safety tips.",
    "3️⃣ Data displayed as chat responses + destination cards.",
    "4️⃣ User can search, filter, and customize travel plans.",
  ];

  return (
    <section id="how" className="py-20 px-6 text-center bg-white">
      <h2 className="text-4xl font-bold mb-8">⚡ How This Project Works</h2>
      <div className="max-w-3xl mx-auto space-y-6 text-lg text-gray-700">
        {steps.map((step, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.3 }}
          >
            {step}
          </motion.p>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
