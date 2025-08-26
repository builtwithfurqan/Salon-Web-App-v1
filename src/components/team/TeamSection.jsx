/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const teamMembers = [
  {
    name: "John Doe",
    role: "Senior Barber",
    bio: "Expert in modern & classic cuts.",
    img: "https://images.unsplash.com/photo-1606813909027-5a76c73b5f35?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Sarah Lee",
    role: "Hair Stylist",
    bio: "Specialist in coloring & styling.",
    img: "https://images.unsplash.com/photo-1606813899658-21bfc44d3e42?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Michael Smith",
    role: "Beard Specialist",
    bio: "Master in beard grooming & trims.",
    img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Emma Brown",
    role: "Stylist",
    bio: "Creative stylist for trendy looks.",
    img: "https://images.unsplash.com/photo-1544717305-996b815c338c?auto=format&fit=crop&w=500&q=80",
  },
];

export default function TeamSection() {
  const [index, setIndex] = useState(0);

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % teamMembers.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % teamMembers.length);
  };

  return (
    <section id="team" className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-10">
          Meet Our Team
        </h2>

        <div className="relative w-full max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col items-center"
            >
              <img
                src={teamMembers[index].img}
                alt={teamMembers[index].name}
                className="w-32 h-32 object-cover rounded-full mb-4 shadow-md"
              />
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                {teamMembers[index].name}
              </h3>
              <p className="text-purple-600 font-medium">
                {teamMembers[index].role}
              </p>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                {teamMembers[index].bio}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Prev Button */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-0 -translate-y-1/2 bg-white dark:bg-gray-800 p-2 rounded-full shadow hover:bg-purple-100 dark:hover:bg-gray-700 transition"
          >
            <ChevronLeft className="w-6 h-6 text-purple-600" />
          </button>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-0 -translate-y-1/2 bg-white dark:bg-gray-800 p-2 rounded-full shadow hover:bg-purple-100 dark:hover:bg-gray-700 transition"
          >
            <ChevronRight className="w-6 h-6 text-purple-600" />
          </button>
        </div>
      </div>
    </section>
  );
}
