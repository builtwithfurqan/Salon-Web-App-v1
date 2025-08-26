/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../features/themeSlice";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Sun, Moon } from "lucide-react";

export default function Header() {
    const dispatch = useDispatch();
    const { darkModeEnable } = useSelector(state => state.theme);

    const [open, setOpen] = useState(false);
    const [dropdown, setDropdown] = useState(null);

    const navItems = [
        { label: "Home", link: "#hero" },
        {
            label: "Services",
            subItems: [
                { label: "Haircuts", link: "#haircuts" },
                { label: "Beard Grooming", link: "#beard" },
                { label: "Hair Coloring", link: "#coloring" },
            ],
        },
        {
            label: "About",
            subItems: [
                { label: "Our Story", link: "#story" },
                { label: "Team", link: "#team" },
            ],
        },
        { label: "Reviews", link: "#reviews" },
        { label: "Contact", link: "#contact" },
    ];

    useEffect(() => {
        document.documentElement.classList.toggle("dark", darkModeEnable);
    }, [darkModeEnable]);

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-black shadow-md">
            <div className="container mx-auto flex items-center justify-between px-6 py-4">
                {/* Logo */}
                <motion.h1
                    className="text-2xl font-bold text-purple-600 dark:text-purple-400"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    Your Logo
                </motion.h1>

                {/* Desktop Nav */}
                <nav className="hidden md:flex space-x-8 text-black dark:text-white font-medium relative">
                    {navItems.map((item, i) =>
                        item.subItems ? (
                            <div key={i} className="group relative cursor-pointer">
                                <span className="flex items-center hover:text-purple-500">
                                    {item.label}
                                    <ChevronDown size={16} className="ml-1" />
                                </span>
                                <div className="absolute hidden group-hover:block bg-white dark:bg-black mt-2 rounded-md shadow-lg min-w-[180px]">
                                    {item.subItems.map((sub, j) => (
                                        <a
                                            key={j}
                                            href={sub.link}
                                            className="block px-4 py-2 text-sm hover:bg-purple-600 hover:text-white transition"
                                        >
                                            {sub.label}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <a
                                key={i}
                                href={item.link}
                                className="hover:text-purple-500"
                            >
                                {item.label}
                            </a>
                        )
                    )}
                    {/* Theme Toggle */}
                    <button
                        onClick={() => dispatch(toggleTheme())}
                        className="ml-6 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition"
                    >
                        {darkModeEnable ? (
                            <Sun className="text-yellow-400" />
                        ) : (
                            <Moon className="text-black" />
                        )}
                    </button>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-black dark:text-white"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden bg-white dark:bg-black px-6 py-4 space-y-2 text-black dark:text-white font-medium"
                    >
                        {navItems.map((item, i) =>
                            item.subItems ? (
                                <div key={i}>
                                    <button
                                        className="flex justify-between items-center w-full hover:text-purple-500"
                                        onClick={() =>
                                            setDropdown(dropdown === i ? null : i)
                                        }
                                    >
                                        {item.label}
                                        <ChevronDown
                                            className={`ml-2 transition-transform ${dropdown === i ? "rotate-180" : ""
                                                }`}
                                        />
                                    </button>
                                    <AnimatePresence>
                                        {dropdown === i && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: "auto" }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="ml-4 mt-2 space-y-2"
                                            >
                                                {item.subItems.map((sub, j) => (
                                                    <a
                                                        key={j}
                                                        href={sub.link}
                                                        className="block text-sm hover:text-purple-500"
                                                    >
                                                        {sub.label}
                                                    </a>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <a
                                    key={i}
                                    href={item.link}
                                    className="block hover:text-purple-500"
                                >
                                    {item.label}
                                </a>
                            )
                        )}
                        {/* Theme Toggle Mobile */}
                        <button
                            onClick={() => dispatch(toggleTheme())}
                            className="mt-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition"
                        >
                            {darkModeEnable ? (
                                <Sun className="text-yellow-400" />
                            ) : (
                                <Moon className="text-black" />
                            )}
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
