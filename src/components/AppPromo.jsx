import React from "react";
import { FaGooglePlay, FaApple } from "react-icons/fa";

const AppPromo = () => (
  <section className="bg-gradient-to-b from-white to-purple-50 py-20 px-6">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-10">
      {/* Text Content */}
      <div className="text-center md:text-left">
        <h2 className="text-4xl font-bold text-purple-800 mb-4">📱 Get the QuizNow App</h2>
        <p className="text-gray-600 text-lg mb-6">
          Download now and start your quiz journey on the go. Available on both Google Play and App Store.
        </p>

        <div className="flex justify-center md:justify-start gap-4">
          <a
            href="#"
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
          >
            <FaGooglePlay className="text-xl" />
            <span className="text-sm font-medium">Google Play</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
          >
            <FaApple className="text-xl" />
            <span className="text-sm font-medium">App Store</span>
          </a>
        </div>
      </div>

      {/* App Image */}
      <div>
        <img
          src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80"
          alt="Mobile App"
          className="w-full max-w-lg mx-auto md:mx-0 rounded-xl shadow-lg"
        />
      </div>
    </div>
  </section>
);

export default AppPromo;
