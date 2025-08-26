/* eslint-disable no-unused-vars */
import React from "react";
import { Scissors, Palette, Sparkles, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      icon: <Scissors size={40} />,
      title: "Haircuts",
      desc: "Trendy & classic haircuts tailored to your style.",
    },
    {
      icon: <Users size={40} />,
      title: "Beard Grooming",
      desc: "Professional beard trims & styling for a sharp look.",
    },
    {
      icon: <Palette size={40} />,
      title: "Hair Coloring",
      desc: "Premium color treatments to match your personality.",
    },
    {
      icon: <Sparkles size={40} />,
      title: "Styling",
      desc: "Finish your look with professional styling & care.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-100 dark:bg-gray-950 transition-colors">
      <div className="container mx-auto px-6 text-center">
        {/* Section Title */}
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-12 text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Our <span className="text-purple-600">Services</span>
        </motion.h2>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-md hover:shadow-lg transition cursor-pointer border border-gray-200 dark:border-gray-800"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="flex justify-center mb-4 text-purple-600 dark:text-purple-400">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
