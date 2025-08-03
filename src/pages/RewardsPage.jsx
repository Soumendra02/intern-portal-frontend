import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGift, FiCheckCircle, FiClock, FiLoader } from 'react-icons/fi';

const RewardsPage = () => {
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from the new backend API endpoint
  useEffect(() => {
    const fetchRewardsData = async () => {
      try {
        const response = await fetch('https://intern-portal-backend-nuba.onrender.com/api/rewards');
        if (!response.ok) {
          throw new Error('Failed to fetch rewards data');
        }
        const data = await response.json();
        setRewards(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchRewardsData();
  }, []);

  // Framer Motion variants for staggered animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  // Framer Motion variants for individual card animation
  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <FiLoader className="animate-spin text-4xl text-indigo-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100 p-4 text-center">
        <p className="text-red-500 font-medium">Error: {error}. Please ensure the backend server is running on port 5000.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-8 lg:p-10">
      <motion.h1
        className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6 sm:mb-8 lg:mb-10 text-center md:text-left"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        My Rewards
      </motion.h1>

      {rewards.length > 0 ? (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {rewards.map((reward, index) => (
            <motion.div
              key={index}
              className="bg-white p-5 sm:p-6 rounded-xl shadow-md border border-gray-200 flex flex-col justify-between cursor-pointer hover:shadow-lg transition-shadow duration-300"
              variants={cardVariants}
              whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center justify-between mb-3">
                {/* Updated to use the 'reward' property */}
                <h3 className="text-lg sm:text-xl font-bold text-gray-800">{reward.reward}</h3>
                <div className="text-2xl text-indigo-500"><FiGift /></div>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  // Updated to use the 'unlocked' boolean property
                  reward.unlocked
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {/* Updated to use the 'unlocked' boolean property */}
                  {reward.unlocked ? <FiCheckCircle className="mr-1" /> : <FiClock className="mr-1" />}
                  {reward.unlocked ? 'Unlocked' : 'Locked'}
                </span>
                {!reward.unlocked && (
                  <button className="ml-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors duration-200">
                    Unlock Hint
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          className="text-center p-8 bg-white rounded-xl shadow-md border border-gray-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <FiGift className="text-6xl text-gray-400 mx-auto mb-4" />
          <p className="text-xl font-medium text-gray-700">No rewards available yet!</p>
          <p className="text-gray-500 mt-2">Keep up the great work to earn some awesome rewards.</p>
        </motion.div>
      )}
    </div>
  );
};

export default RewardsPage;