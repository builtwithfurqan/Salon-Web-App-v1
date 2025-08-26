/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

export default function Reviews() {
  const testimonials = [
    {
      name: "Ali Khan",
      text: "Best haircut I’ve ever had! Professional staff and amazing vibes.",
      rating: 5,
    },
    {
      name: "Sara Ahmed",
      text: "Loved the beard grooming service. Highly recommended!",
      rating: 4,
    },
    {
      name: "John Doe",
      text: "Great experience. The coloring service gave me a new look!",
      rating: 5,
    },
  ];

  const [index, setIndex] = useState(0);

  const nextReview = () => setIndex((index + 1) % testimonials.length);
  const prevReview = () =>
    setIndex((index - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="reviews" className="py-20 bg-white dark:bg-black transition-colors">
      <div className="container mx-auto px-6 text-center">
        {/* Section Title */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-12 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          What Our <span className="text-purple-600">Clients Say</span>
        </motion.h2>

        {/* Review Slider */}
        <div className="relative max-w-xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="p-8 bg-gray-100 dark:bg-gray-900 rounded-2xl shadow-md"
            >
              <p className="text-gray-700 dark:text-gray-300 text-lg italic mb-4">
                “{testimonials[index].text}”
              </p>
              <div className="flex justify-center mb-2">
                {Array.from({ length: testimonials[index].rating }).map((_, i) => (
                  <Star key={i} className="text-yellow-400 w-5 h-5 fill-yellow-400" />
                ))}
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                {testimonials[index].name}
              </h4>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-between absolute top-1/2 left-0 right-0 -translate-y-1/2">
            <button
              onClick={prevReview}
              className="p-2 bg-gray-200 dark:bg-gray-800 rounded-full shadow hover:scale-110 transition"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={nextReview}
              className="p-2 bg-gray-200 dark:bg-gray-800 rounded-full shadow hover:scale-110 transition"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
