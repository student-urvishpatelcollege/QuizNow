import React from 'react';
import trophy from '../assets/images/trophy.png'; 

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-purple-700 to-purple-900 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Text Content */}
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            Daily Quiz, <span className="text-yellow-300">Daily Bonus</span> —<br />
            <span className="text-purple-200">Play Today!</span>
          </h1>
          <p className="text-purple-200 text-base mb-6">
            QuizNow is your daily trivia & quiz battleground. Explore new surprises, challenges, and rewards — every single day!
          </p>
          <button className="bg-yellow-400 text-black px-6 py-3 rounded-full font-bold shadow-lg hover:bg-yellow-300 transition-all duration-300">
            🎮 Start Playing Now
          </button>
        </div>

        {/* Right Trophy Image */}
        <div className="flex justify-center md:justify-end">
          <img
            src={trophy}
            alt="Trophy"
            className="w-[320px] md:w-[450px] animate-bounce-slow mt-3"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
