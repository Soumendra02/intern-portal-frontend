import React from 'react';
import './index.css';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider, useAuth } from './context/AuthContext';

import Layout from './pages/Layout';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import RewardsPage from './pages/RewardsPage';
import LeaderboardPage from './pages/LeaderboardPage';
import ProfilePage from './pages/ProfiePage';

const Protected = ({ children }) => {
  const { userEmail } = useAuth();
  return userEmail ? children : <Navigate to="/" replace />;
};

const App = () => {
  const router = createBrowserRouter([
    { path: '/', element: <LoginPage /> },
    {
      path: '/',
      element: <Protected><Layout /></Protected>,
      children: [
        { path: 'dashboard', element: <Dashboard /> },
        { path: 'rewards', element: <RewardsPage /> },
        { path: 'leaderboard', element: <LeaderboardPage /> },
        { path: 'profile', element: <ProfilePage/> },
      ],
    },
    { path: '*', element: <Navigate to="/" replace /> },
  ]);

  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <ToastContainer position="top-center" autoClose={3000} />
    </AuthProvider>
  );
};

export default App;