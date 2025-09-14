import React from "react";
import { motion } from "framer-motion";

const Testimonials = () => {
  const reviews = [
    {
      name: "Adam",
      text: "Incredible accuracy! It helped me plan a multi-city Europe trip with great tips on where to stay and what to do in each city.",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Aisha",
      text: "Fantastic food suggestions! I discovered incredible local dishes I wouldn’t have tried without the app’s help.",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Rohit",
      text: "Super helpful for solo travelers like me. It provided safety tips, transportation options, and food recommendations all in one place!",
      img: "https://randomuser.me/api/portraits/men/12.jpg",
    },
    {
      name: "Hazel",
      text: "Effortless planning! The app calculated travel costs and suggested the best transport options between cities, saving me a lot of hassle.",
      img: "https://randomuser.me/api/portraits/women/33.jpg",
    },
    {
      name: "David",
      text: "This app helped me plan my Goa trip hassle-free and India looks more and more beautiful with this beautiful travel companion 🌴",
      img: "https://randomuser.me/api/portraits/men/33.jpg",
    },
    {
      name: "William",
      text: "Absolutely amazing! The AI suggested hidden gems in Paris that I never would have found on my own. Highly recommend!",
      img: "https://randomuser.me/api/portraits/men/3.jpg",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-100 text-center px-6">
      <h2 className="text-4xl font-bold mb-10">💬 What Users Say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {reviews.map((review, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="bg-white p-6 rounded-2xl shadow-xl"
          >
            <img
              src={review.img}
              alt={review.name}
              className="w-16 h-16 mx-auto rounded-full mb-4"
            />
            <p className="italic text-gray-600">"{review.text}"</p>
            <h4 className="mt-4 font-semibold">{review.name}</h4>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
