import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const LeaderboardPage = () => {
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await fetch('https://intern-portal-backend-nuba.onrender.com/api/leaderboard');
        const data = await response.json();

        // Add "points" key for compatibility
        const formattedData = data.map((item) => ({
          ...item,
          points: item.donations || item.points || 0,
        }));

        setLeaderboard(formattedData);
      } catch (error) {
        console.error("Error fetching leaderboard:", error);
      }
    };

    fetchLeaderboard();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.08,
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-8 lg:p-10">
      <motion.h2
        className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6 lg:mb-8 text-center md:text-left"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        Leaderboard
      </motion.h2>

      <motion.div
        className="overflow-x-auto rounded-xl shadow-lg border border-gray-200"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <table className="w-full bg-white border-collapse">
          <thead>
            <tr className="bg-indigo-600 text-white text-left text-xs sm:text-sm uppercase tracking-wider">
              <th className="py-3 px-3 sm:px-4 rounded-tl-xl w-1/6">Rank</th>
              <th className="py-3 px-3 sm:px-4 w-3/6">Name</th>
              <th className="py-3 px-3 sm:px-4 rounded-tr-xl w-2/6">Points</th>
            </tr>
          </thead>
          <tbody>
            {leaderboard.map((user, idx) => (
              <motion.tr
                key={idx}
                className="border-b border-gray-100 last:border-b-0 hover:bg-indigo-50 transition-colors duration-200 ease-in-out"
                variants={rowVariants}
                whileHover={{ boxShadow: "0 6px 20px rgba(0,0,0,0.15)" }}
              >
                <td className="py-3 px-3 sm:px-4 font-bold text-gray-700 text-sm sm:text-base">{idx + 1}</td>
                <td className="py-3 px-3 sm:px-4 text-gray-800 text-sm sm:text-base">{user.name}</td>
                <td className="py-3 px-3 sm:px-4 text-indigo-700 font-extrabold text-sm sm:text-base">{user.points}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
};

export default LeaderboardPage;