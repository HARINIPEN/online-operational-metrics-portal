import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Register() {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://picsum.photos/id/190/1920/1080?blur=5')] bg-cover bg-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md overflow-hidden rounded-xl shadow-2xl"
      >
        <div className="bg-[#2c3e50] p-4 text-center">
          <h1 className="text-white font-semibold text-lg">Online Operational Metrics Portal</h1>
        </div>
        <div className="bg-white p-8">
          <h2 className="text-2xl font-bold text-center text-green-700 mb-8">Register</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input 
                type="text" 
                placeholder="Enter your name"
                className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input 
                type="email" 
                placeholder="Enter your email"
                className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input 
                type="password" 
                placeholder="Create a password"
                className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
              <select 
                className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all bg-white"
                required
              >
                <option value="">Select Role</option>
                <option value="admin">Admin</option>
                <option value="manager">Manager</option>
                <option value="user">User</option>
              </select>
            </div>
            <button 
              type="submit"
              className="w-full bg-[#27ae60] hover:bg-[#219150] text-white font-semibold py-2 rounded-md transition-colors shadow-lg mt-4"
            >
              Register
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account? <Link to="/login" className="text-green-700 hover:underline">Login here.</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
