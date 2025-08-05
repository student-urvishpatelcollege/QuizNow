import React from "react";

const Winners = () => (
  <section className="py-20 px-4 bg-gradient-to-br from-white to-purple-50 text-center">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-4xl font-extrabold text-purple-800 mb-4">
        🏆 QuizNow Winners
      </h2>
      <p className="text-lg text-gray-600 mb-8">
        Meet our weekly champions who have proven their knowledge and skills.
        <br className="hidden md:block" />
        Join the ranks of QuizNow winners today!
      </p>

      <div className="flex justify-center mb-4">
        <img
          src="src/assets/images/trophy-award.png" 
          alt="Winners Trophy"
          className="w-50 h-50 object-contain animate-bounce mt-5"
        />
      </div>

      <button className="bg-purple-600 text-white py-3 px-6 rounded-full font-semibold text-sm tracking-wide shadow-md hover:bg-purple-700 transition-all duration-300">
        LEARN MORE
      </button>
    </div>
  </section>
);

export default Winners;
