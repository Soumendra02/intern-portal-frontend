import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiDollarSign, FiAward, FiUserCheck, FiLink, FiAlertCircle } from 'react-icons/fi';

const Spinner = () => (
  <div className="flex items-center justify-center space-x-2">
    <div className="w-8 h-8 border-4 border-t-indigo-600 border-gray-200 rounded-full animate-spin" />
    <span className="text-gray-600 font-medium">Loading...</span>
  </div>
);

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from backend
  useEffect(() => {
    fetch('https://intern-portal-backend-nuba.onrender.com/api/intern')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => setUserData(data))
      .catch((err) => {
        console.error('Failed to fetch data:', err);
        setError('Failed to load data');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
        <div className="bg-white p-6 rounded-xl shadow flex items-center gap-3">
          <FiAlertCircle className="text-red-500 text-2xl" />
          <div>
            <p className="font-semibold text-gray-800">Something went wrong</p>
            <p className="text-sm text-gray-600">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: 'Referral Code',
      value: userData.referralCode,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      icon: <FiLink className="text-indigo-500 text-3xl" />,
    },
    {
      title: 'Amount Raised',
      value: `₹${userData.totalDonations}`,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      icon: <FiDollarSign className="text-green-500 text-3xl" />,
    },
    {
      title: 'Rewards Earned',
      value: Math.floor(userData.totalDonations / 1500),
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      icon: <FiAward className="text-yellow-500 text-3xl" />,
    },
    {
      title: 'Intern Status',
      value: 'Active',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      icon: <FiUserCheck className="text-blue-500 text-3xl" />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 10 },
    },
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-8 lg:p-10">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mb-6 sm:mb-8 lg:mb-10"
      >
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 text-center md:text-left">
          Dashboard Overview
        </h1>
        <p className="mt-2 text-lg text-gray-600 text-center md:text-left">
          Welcome, <span className="font-semibold text-indigo-600">{userData.name}</span> 👋
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className={`bg-white p-5 sm:p-6 rounded-xl shadow-md border border-gray-200 flex flex-col justify-between items-start cursor-pointer hover:shadow-lg transition-shadow duration-300 ${stat.bgColor}`}
            variants={cardVariants}
            whileHover={{ y: -5, boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center justify-between w-full mb-3">
              <h3 className="text-sm sm:text-base font-semibold text-gray-700">{stat.title}</h3>
              {stat.icon}
            </div>
            <p className={`${stat.color} text-2xl sm:text-3xl font-extrabold`}>{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Activities</h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="bg-white p-6 rounded-xl shadow"
        >
          <p className="text-gray-600">No recent activities to display.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;