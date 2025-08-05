import React from "react";

const steps = [
  {
    title: "Enter the Game",
    image:
      "https://images.unsplash.com/photo-1680999695938-9f11df329424?w=600&auto=format&fit=crop&q=60",
  },
  {
    title: "Play the Game",
    image:
      "https://media.istockphoto.com/id/919910928/photo/excited-of-friends-watching-tv-from-tablet.webp?a=1&b=1&s=612x612&w=0&k=20&c=V33v67SsedStaHAd0fhSUmyxjpvcukHFgtmOLYrxqm4=",
  },
  {
    title: "Earn Coins",
    image:
      "https://images.unsplash.com/photo-1669951584309-492ed24d274f?w=600&auto=format&fit=crop&q=60",
  },
];

const HowItWorks = () => (
  <section className="py-20 px-4 bg-gradient-to-b from-white to-purple-50">
    <div className="max-w-6xl mx-auto text-center">
      <h2 className="text-4xl font-bold text-purple-800 mb-12">🎯 How It Works</h2>

      <div className="grid gap-8 md:grid-cols-3">
        {steps.map(({ title, image }, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            <div className="relative">
              <img
                src={image}
                alt={title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <span className="absolute top-2 left-2 bg-purple-600 text-white px-3 py-1 text-xs rounded-full shadow">
                Step {i + 1}
              </span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
