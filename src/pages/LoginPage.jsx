import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { setUserEmail } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !pass) return toast.error('Fill all fields!');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast.error('Invalid email!');
    setIsSubmitting(true);
    toast.success('Logged in!');
    setUserEmail(email);
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-xl w-full max-w-sm space-y-4">
        <h2 className="text-2xl font-bold text-center">Login to Intern Portal</h2>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full border p-2 rounded" />
        <input value={pass} onChange={(e) => setPass(e.target.value)} type="password" placeholder="Password" className="w-full border p-2 rounded" />
        <button type="submit" disabled={isSubmitting} className="w-full bg-indigo-600 text-white py-2 rounded font-semibold">{isSubmitting ? 'Logging in...' : 'Login'}</button>
      </form>
    </div>
  );
};

export default LoginPage;