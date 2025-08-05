import React from "react";
import { FaGamepad, FaUsers, FaChartLine, FaTrophy } from "react-icons/fa";

const statsData = [
  {
    label: "100+ Quizzes",
    icon: <FaGamepad className="text-4xl text-purple-600 mb-3" />,
  },
  {
    label: "3000+ Players",
    icon: <FaUsers className="text-4xl text-purple-600 mb-3" />,
  },
  {
    label: "80% Engagement",
    icon: <FaChartLine className="text-4xl text-purple-600 mb-3" />,
  },
  {
    label: "60+ Challenge Winners",
    icon: <FaTrophy className="text-4xl text-purple-600 mb-3" />,
  },
];

const Stats = () => (
  <section className="bg-gradient-to-br from-purple-50 to-white py-20 px-4 text-center">
    <h2 className="text-4xl font-bold text-purple-800 mb-12">📊 Progress & Success</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
      {statsData.map(({ label, icon }, i) => (
        <div
          key={i}
          className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
        >
          <div className="flex flex-col items-center">
            {icon}
            <p className="text-xl font-semibold text-gray-800">{label}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Stats;
