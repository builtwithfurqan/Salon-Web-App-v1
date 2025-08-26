import React from "react";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 py-10 mt-16">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Logo / Intro */}
        <div>
          <h2 className="text-2xl font-bold text-purple-500">Your Logo</h2>
          <p className="mt-3 text-sm">
            Premium salon experience with professional barbers & stylists.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#hero" className="hover:text-purple-400">Home</a></li>
            <li><a href="#services" className="hover:text-purple-400">Services</a></li>
            <li><a href="#team" className="hover:text-purple-400">Our Team</a></li>
            <li><a href="#reviews" className="hover:text-purple-400">Reviews</a></li>
            <li><a href="#contact" className="hover:text-purple-400">Contact</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-purple-400"><Facebook /></a>
            <a href="#" className="hover:text-purple-400"><Instagram /></a>
            <a href="#" className="hover:text-purple-400"><Twitter /></a>
            <a href="#" className="hover:text-purple-400"><Linkedin /></a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} | Built by <span className="text-purple-500 font-semibold">TF Innovators</span>
      </div>
    </footer>
  );
}
