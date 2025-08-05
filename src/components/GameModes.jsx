import React from "react";
import { FaCrown, FaGamepad, FaQuestionCircle } from "react-icons/fa";

const gameModes = [
  {
    title: "Daily Trivia",
    icon: <FaQuestionCircle className="text-4xl text-purple-600 mb-4" />,
    bg: "bg-white",
  },
  {
    title: "Daily Play & Win",
    icon: <FaGamepad className="text-4xl text-yellow-600 mb-4" />,
    bg: "bg-gradient-to-r from-purple-500 to-indigo-600 text-white",
  },
  {
    title: "Play Like King",
    icon: <FaCrown className="text-4xl text-orange-500 mb-4" />,
    bg: "bg-white",
  },
];

const GameModes = () => (
  <section className="bg-gradient-to-br from-purple-100 to-purple-200 py-16 px-4">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-purple-800">
        Choose Your Game Mode
      </h2>
      <div className="grid gap-6 md:grid-cols-3">
        {gameModes.map(({ title, icon, bg }, i) => (
          <div
            key={i}
            className={`rounded-xl shadow-lg p-6 text-center transform transition duration-300 hover:scale-105 ${bg}`}
          >
            <div className="flex flex-col items-center">
              {icon}
              <h3 className="text-xl font-semibold mb-4">{title}</h3>
              <button className={`mt-2 px-5 py-2 rounded-full font-medium transition ${i === 1
                  ? "bg-white text-purple-700 hover:bg-gray-100"
                  : "bg-purple-600 text-white hover:bg-purple-700"
                }`}>
                Start Now →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default GameModes;


