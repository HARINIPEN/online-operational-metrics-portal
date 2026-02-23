import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  FileText,
  MessageSquare
} from 'lucide-react';
import { motion } from 'motion/react';

const data = [
  { name: 'Jan', value: 30 },
  { name: 'Feb', value: 45 },
  { name: 'Mar', value: 35 },
  { name: 'Apr', value: 60 },
  { name: 'May', value: 55 },
  { name: 'Jun', value: 85 },
  { name: 'Jul', value: 75 },
  { name: 'Aug', value: 95 },
  { name: 'Sep', value: 80 },
];

const stats = [
  { label: 'Total Tasks', value: '120', icon: Clock, color: 'bg-blue-600', trend: '+12%' },
  { label: 'Completed Tasks', value: '95', icon: CheckCircle2, color: 'bg-cyan-500', trend: '+5%' },
  { label: 'Performance', value: 'Good', icon: TrendingUp, color: 'bg-emerald-500', trend: 'Stable' },
  { label: 'Reports', value: '15', icon: FileText, color: 'bg-purple-600', trend: '+2' },
];

const recentReports = [
  { date: '23/04/2024', title: 'Daily Metrics Report' },
  { date: '22/04/2024', title: 'Weekly Summary' },
  { date: '21/04/2024', title: 'Daily Commentary' },
  { date: '20/04/2024', title: 'Weekly Report' },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <div className="text-sm text-slate-500">Last updated: Today at 10:30 AM</div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`${stat.color} rounded-xl p-6 text-white shadow-lg relative overflow-hidden group`}
          >
            <div className="relative z-10">
              <p className="text-xs font-medium opacity-80 uppercase tracking-wider">{stat.label}</p>
              <div className="flex items-end justify-between mt-2">
                <h3 className="text-3xl font-bold">{stat.value}</h3>
                <stat.icon size={24} className="opacity-40 group-hover:scale-110 transition-transform" />
              </div>
              <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold bg-white/20 w-fit px-2 py-1 rounded">
                <span>{stat.trend}</span>
                <span className="opacity-60">vs last month</span>
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-125 transition-transform">
              <stat.icon size={120} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Overview Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-800">Performance Overview</h3>
            <select className="text-xs border border-slate-200 rounded px-2 py-1 outline-none">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="font-bold text-slate-800 mb-6">Recent Reports</h3>
          <div className="space-y-4">
            {recentReports.map((report, index) => (
              <div 
                key={index} 
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-100"
              >
                <div className="w-10 h-10 rounded bg-slate-100 flex items-center justify-center text-slate-500">
                  <FileText size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800">{report.title}</p>
                  <p className="text-[10px] text-slate-500">{report.date}</p>
                </div>
                <MessageSquare size={16} className="text-slate-300" />
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
            View All Reports
          </button>
        </div>
      </div>
    </div>
  );
}
