import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://picsum.photos/id/180/1920/1080?blur=5')] bg-cover bg-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md overflow-hidden rounded-xl shadow-2xl"
      >
        <div className="bg-[#2c3e50] p-4 text-center">
          <h1 className="text-white font-semibold text-lg">Online Operational Metrics Portal</h1>
        </div>
        <div className="bg-white p-8">
          <h2 className="text-2xl font-bold text-center text-slate-800 mb-8">Login</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input 
                type="email" 
                placeholder="Enter your email"
                className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input 
                type="password" 
                placeholder="Enter your password"
                className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-[#3498db] hover:bg-[#2980b9] text-white font-semibold py-2 rounded-md transition-colors shadow-lg"
            >
              Login
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-600">
            Don't have an account? <Link to="/register" className="text-blue-600 hover:underline">Register here.</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
