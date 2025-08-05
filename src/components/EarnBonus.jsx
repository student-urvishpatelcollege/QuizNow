import React from "react";
import { FaBrain, FaCoins, FaRocket } from "react-icons/fa";

const cards = [
  {
    title: "Test your IQ!",
    image:
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=400&q=80",
    icon: <FaBrain className="text-3xl text-purple-600 mb-4" />,
  },
  {
    title: "Learn & Earn",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80",
    icon: <FaCoins className="text-3xl text-yellow-500 mb-4" />,
  },
  {
    title: "Test before Play",
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
    icon: <FaRocket className="text-3xl text-indigo-500 mb-4" />,
  },
];

const EarnBonus = () => (
  <section className="py-16 px-4 bg-gradient-to-b from-white to-purple-100">
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-purple-800 mb-2">
        Play, Learn & Earn Bonus
      </h2>
      <p className="text-gray-600 text-lg">
        Choose your path, challenge yourself, and reap the rewards!
      </p>
    </div>

    <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
      {cards.map(({ title, image, icon }, i) => (
        <div
          key={i}
          className="group bg-white rounded-xl shadow-lg overflow-hidden transition transform hover:scale-105 hover:shadow-xl"
        >
          <div className="relative">
            <img
              src={image}
              alt={title}
              className="w-full h-48 object-cover group-hover:brightness-90 transition"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition" />
          </div>
          <div className="p-6 text-center">
            {icon}
            <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
            <button className="mt-4 inline-block px-5 py-2 bg-purple-600 text-white rounded-full text-sm hover:bg-purple-700 transition">
              Start Now →
            </button>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default EarnBonus;
