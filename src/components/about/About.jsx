/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import barber from "../../assets/barber.png";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-gray-50 dark:bg-gray-950 transition-colors"
    >
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Image / Illustration */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden shadow-lg"
        >
          <img
            src={barber}
            alt="About Salon"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
            About <span className="text-purple-600">Us</span>
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
            At <span className="font-semibold">Your Salon</span>, we believe that
            grooming is more than just a service – it’s an experience. Our team
            of professionals are dedicated to giving you the perfect look with a
            relaxing atmosphere.
          </p>
          <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            From modern hairstyles to classic beard grooming, we blend style,
            comfort, and care to ensure you leave feeling confident.
          </p>
          <button className="px-6 py-3 bg-purple-600 text-white rounded-xl shadow hover:bg-purple-700 transition">
            Meet Our Team
          </button>
        </motion.div>
      </div>
    </section>
  );
}
