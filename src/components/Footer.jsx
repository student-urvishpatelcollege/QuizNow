import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => (
  <footer className="bg-black text-white py-10 px-6">
    <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-4">
      {/* Brand */}
      <div>
        <h3 className="text-2xl font-bold mb-3 text-purple-400">QuizNow</h3>
        <p className="text-sm text-gray-400">
          Engage your skills and explore every day. Test your mind with QuizNow.
        </p>
      </div>

      {/* Links */}
      <div>
        <h4 className="font-semibold text-lg mb-3">Important Links</h4>
        <ul className="space-y-2 text-sm text-gray-300">
          <li className="hover:text-white cursor-pointer transition">How QuizKwik Works?</li>
          <li className="hover:text-white cursor-pointer transition">Return & Refund Policy</li>
        </ul>
      </div>

      {/* Support */}
      <div>
        <h4 className="font-semibold text-lg mb-3">Support</h4>
        <ul className="space-y-2 text-sm text-gray-300">
          <li className="hover:text-white cursor-pointer transition">Help Center</li>
          <li className="hover:text-white cursor-pointer transition">Contact Us</li>
        </ul>
      </div>

      {/* Social */}
      <div>
        <h4 className="font-semibold text-lg mb-3">Follow Us</h4>
        <p className="text-sm text-gray-400 mb-2">Stay connected on social platforms:</p>
        <div className="flex gap-4 text-xl">
          <a href="#" className="hover:text-purple-400 transition"><FaFacebookF /></a>
          <a href="#" className="hover:text-purple-400 transition"><FaTwitter /></a>
          <a href="#" className="hover:text-purple-400 transition"><FaInstagram /></a>
        </div>
      </div>
    </div>

    <div className="mt-10 text-center text-sm text-gray-500 border-t border-gray-800 pt-6">
      © {new Date().getFullYear()} QuizNow. All rights reserved.
    </div>
  </footer>
);

export default Footer;
