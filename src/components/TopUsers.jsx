import React from "react";
import { FaMedal } from "react-icons/fa";

const avatars = [
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/65.jpg",
  "https://randomuser.me/api/portraits/women/68.jpg"
];

const usernames = ["Alex", "Sophia", "David", "Emma"];

const TopUsers = () => (
  <section className="bg-gradient-to-b from-purple-50 to-white py-20 px-4 text-center">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold text-purple-800 mb-4">
        🌟 Be the Top on the List
      </h2>
      <p className="text-gray-600 text-lg mb-12">
        Compete with the best players and climb the leaderboard. Show your
        knowledge and become a QuizKwik champion!
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {avatars.map((avatar, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <div className="relative w-24 h-24 mx-auto mb-4">
              <img
                src={avatar}
                alt={`User ${i + 1}`}
                className="w-full h-full object-cover rounded-full border-4 border-purple-500"
              />
              {i === 0 && (
                <FaMedal className="absolute -top-2 -right-2 text-yellow-400 text-xl" title="Top Performer" />
              )}
            </div>
            <h3 className="text-lg font-semibold text-gray-800">{usernames[i]}</h3>
            <p className="text-sm text-gray-500">Rank #{i + 1}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TopUsers;
