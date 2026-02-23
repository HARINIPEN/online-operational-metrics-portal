import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Download } from 'lucide-react';
import { motion } from 'motion/react';

const initialRecords = [
  { id: 1, taskName: 'Data Analysis', hours: 4, date: '23/04/2024' },
  { id: 2, taskName: 'System Monitoring', hours: 3.5, date: '22/04/2024' },
  { id: 3, taskName: 'Report Preparation', hours: 2, date: '21/04/2024' },
  { id: 4, taskName: 'Client Meeting', hours: 1.5, date: '20/04/2024' },
  { id: 5, taskName: 'Backend Optimization', hours: 5, date: '19/04/2024' },
];

export default function Metrics() {
  const [records, setRecords] = useState(initialRecords);
  const [taskName, setTaskName] = useState('');
  const [hours, setHours] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName || !hours) return;

    const newRecord = {
      id: Date.now(),
      taskName,
      hours: parseFloat(hours),
      date: new Date().toLocaleDateString('en-GB'),
    };

    setRecords([newRecord, ...records]);
    setTaskName('');
    setHours('');
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Metrics Management</h1>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors shadow-sm text-sm font-medium">
          <Download size={18} />
          Export Data
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add New Metric Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-bottom border-slate-200">
              <h3 className="font-bold text-slate-800">Add New Metric</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Task Name</label>
                <input 
                  type="text" 
                  value={taskName}
                  onChange={(e) => setTaskName(e.target.value)}
                  placeholder="Enter task name"
                  className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Hours Spent</label>
                <input 
                  type="number" 
                  step="0.5"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  placeholder="Enter hours"
                  className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-[#3498db] hover:bg-[#2980b9] text-white font-semibold py-2 rounded-md transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <Plus size={18} />
                Submit Metric
              </button>
            </form>
          </div>
        </div>

        {/* Metrics Records Table */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-slate-800">Metrics Records</h3>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search tasks..." 
                    className="pl-9 pr-4 py-1.5 text-xs border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                  <Filter size={16} />
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-800 text-white text-xs uppercase tracking-wider">
                    <th className="px-6 py-4 font-semibold">Task Name</th>
                    <th className="px-6 py-4 font-semibold">Hours</th>
                    <th className="px-6 py-4 font-semibold">Date</th>
                    <th className="px-6 py-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {records.map((record) => (
                    <motion.tr 
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      key={record.id} 
                      className="hover:bg-slate-50 transition-colors group"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-slate-800">{record.taskName}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-bold">
                          {record.hours}h
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{record.date}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors">
                          <MoreVertical size={16} />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <p>Showing {records.length} entries</p>
              <div className="flex gap-2">
                <button className="px-3 py-1 border border-slate-200 rounded hover:bg-white transition-colors disabled:opacity-50" disabled>Previous</button>
                <button className="px-3 py-1 border border-slate-200 rounded hover:bg-white transition-colors">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
