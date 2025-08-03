import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FiMail, FiSettings } from 'react-icons/fi';
import { motion } from 'framer-motion';

const ProfilePage = () => {
  const { userEmail } = useAuth();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1,
        duration: 0.5,
        ease: "easeOut"
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const avatarVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20,
        duration: 0.6,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-6 md:p-8 lg:p-10">
      <motion.div
        className="max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl w-full bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow-xl border border-gray-200"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="flex flex-col items-center space-y-4 sm:space-y-6 md:space-y-8">
          {/* User Avatar */}
          <motion.div
            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-full flex items-center justify-center text-4xl sm:text-5xl md:text-6xl font-extrabold shadow-lg border-4 border-white transform hover:scale-105 transition-transform duration-300"
            variants={avatarVariants}
          >
            {userEmail?.[0]?.toUpperCase() || 'U'}
          </motion.div>

          {/* User Information */}
          <motion.h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center"
            variants={itemVariants}
          >
            User Profile
          </motion.h2>
          <motion.div
            className="flex items-center text-gray-600 text-base sm:text-lg md:text-xl break-all px-2" // Responsive font size, break-all for long emails
            variants={itemVariants}
          >
            <FiMail className="mr-2 sm:mr-3 text-indigo-500 text-lg sm:text-xl md:text-2xl flex-shrink-0" /> {/* Responsive icon size */}
            <span className="font-medium text-center">{userEmail || 'No Email Available'}</span>
          </motion.div>

          {/* Settings Section */}
          <motion.div
            className="w-full pt-4 sm:pt-6 border-t border-gray-200 mt-4 sm:mt-6 md:mt-8"
            variants={itemVariants}
          >
            <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-3 sm:mb-4 flex items-center">
              <FiSettings className="mr-2 text-gray-500 text-lg sm:text-xl md:text-2xl flex-shrink-0" />
              Account Settings
            </h3>
            <ul className="space-y-3 sm:space-y-4">
              <motion.li
                className="bg-gray-50 p-3 sm:p-4 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between border border-gray-100 shadow-sm"
                variants={itemVariants}
              >
                <span className="text-gray-700 text-sm sm:text-base mb-1 sm:mb-0">Change Password</span>
                <span className="text-xs sm:text-sm text-gray-400 italic">Coming Soon</span>
              </motion.li>
              <motion.li
                className="bg-gray-50 p-3 sm:p-4 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between border border-gray-100 shadow-sm"
                variants={itemVariants}
              >
                <span className="text-gray-700 text-sm sm:text-base mb-1 sm:mb-0">Update Profile Info</span>
                <span className="text-xs sm:text-sm text-gray-400 italic">Coming Soon</span>
              </motion.li>
              <motion.li
                className="bg-gray-50 p-3 sm:p-4 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between border border-gray-100 shadow-sm"
                variants={itemVariants}
              >
                <span className="text-gray-700 text-sm sm:text-base mb-1 sm:mb-0">Notifications</span>
                <span className="text-xs sm:text-sm text-gray-400 italic">Coming Soon</span>
              </motion.li>
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;