/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import { openAppointment } from "../../features/appointmentSlice";

export default function Hero() {
    const dispatch = useDispatch();

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 transition-colors"
        >
            <div className="container mx-auto px-6 text-center">
                {/* Animated Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: -40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white"
                >
                    Welcome to{" "}
                    <span className="text-purple-600 dark:text-purple-400">
                        Your Brand
                    </span>
                </motion.h1>

                {/* Sub text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.7 }}
                    className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
                >
                    Premium Haircuts, Grooming & Styling – where confidence meets
                    creativity. Book your appointment today!
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.7 }}
                    className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <a
                        href="#services"
                        className="px-6 py-3 rounded-2xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition"
                    >
                        Explore Services
                    </a>
                    <button
                        onClick={() => dispatch(openAppointment())}
                        className="px-6 py-3 rounded-2xl border border-purple-600 text-purple-600 dark:text-purple-400 dark:border-purple-400 font-semibold hover:bg-purple-600 hover:text-white transition"
                    >
                        Book Appointment
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
