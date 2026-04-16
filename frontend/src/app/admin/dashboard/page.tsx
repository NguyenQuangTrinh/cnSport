'use client';

import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  LineChart,
  Line
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Zap, 
  ArrowRight,
  ExternalLink,
  Calendar,
  FileDown
} from 'lucide-react';

// Mock Data for Charts
const revenueData = [
  { name: '01 Oct', current: 2400, previous: 2100 },
  { name: '05 Oct', current: 3200, previous: 2400 },
  { name: '10 Oct', current: 2800, previous: 2900 },
  { name: '15 Oct', current: 4500, previous: 3200 },
  { name: '20 Oct', current: 3800, previous: 3400 },
  { name: '25 Oct', current: 5200, previous: 4100 },
  { name: '30 Oct', current: 4200, previous: 3800 },
];

const categoryData = [
  { name: 'Badminton', value: 12400, color: '#22c55e' },
  { name: 'Basketball', value: 9850, color: '#16a34a' },
  { name: 'Outdoor', value: 8200, color: '#15803d' },
  { name: 'Running', value: 6500, color: '#166534' },
  { name: 'Tennis', value: 4100, color: '#14532d' },
];

const recentOrders = [
  { id: '#ORD-7421', customer: 'Marcus Lane', initials: 'ML', product: 'Kinetic Pro Shuttlecocks', date: 'Oct 12, 2023', amount: '$124.00', status: 'Shipped', statusType: 'success' },
  { id: '#ORD-7420', customer: 'Sarah Chen', initials: 'SC', product: 'Vantage Court Shoes', date: 'Oct 12, 2023', amount: '$189.99', status: 'Processing', statusType: 'warning' },
  { id: '#ORD-7419', customer: 'James Dixon', initials: 'JD', product: 'Carbon X Racket', date: 'Oct 11, 2023', amount: '$345.50', status: 'Shipped', statusType: 'success' },
  { id: '#ORD-7418', customer: 'Riley Adams', initials: 'RA', product: 'Performance Grip Set', date: 'Oct 11, 2023', amount: '$42.00', status: 'Cancelled', statusType: 'error' },
];

export default function AdminDashboardPage() {
  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-700">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tighter text-slate-800">CNSport Overview</h2>
          <p className="text-slate-500 font-medium mt-1">Real-time performance metrics for high-velocity athletes.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white text-slate-600 font-semibold rounded-xl border border-slate-200 flex items-center gap-2 hover:bg-slate-50 transition-colors shadow-sm">
            <Calendar size={18} />
            Last 30 Days
          </button>
          <button className="bg-primary px-6 py-2 text-white font-bold rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-transform flex items-center gap-2">
            <FileDown size={18} />
            Generate Report
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="Total Revenue" 
          value="$42,904.50" 
          trend="+12.5%" 
          isUp={true} 
          icon={<DollarSign size={24} />} 
          sparklineColor="#22c55e"
        />
        <KPICard 
          title="New Orders" 
          value="1,248" 
          trend="+8.2%" 
          isUp={true} 
          icon={<ShoppingBag size={24} />} 
          sparklineColor="#59ee50"
        />
        <KPICard 
          title="Active Users" 
          value="8,902" 
          trend="+15.1%" 
          isUp={true} 
          icon={<Users size={24} />} 
          sparklineColor="#10b981"
        />
        <KPICard 
          title="Conversion Rate" 
          value="3.12%" 
          trend="-2.4%" 
          isUp={false} 
          icon={<Zap size={24} />} 
          sparklineColor="#ef4444"
        />
      </div>

      {/* Main Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Growth Chart */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/50 shadow-sm relative overflow-hidden group">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-black tracking-tight text-slate-800">Revenue Growth</h3>
              <p className="text-sm text-slate-500">Last 30 days vs previous period</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary"></div>
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Current</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Previous</span>
              </div>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}}
                />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area 
                  type="monotone" 
                  dataKey="current" 
                  stroke="#22c55e" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorCurrent)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="previous" 
                  stroke="#e2e8f0" 
                  strokeWidth={2}
                  fill="transparent" 
                  strokeDasharray="5 5"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Selling Categories */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/50 shadow-sm flex flex-col">
          <h3 className="text-2xl font-black tracking-tight text-slate-800 mb-8">Top Categories</h3>
          <div className="flex-1 space-y-6">
            {categoryData.map((item) => (
              <div key={item.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-slate-600">{item.name}</span>
                  <span className="text-sm font-black text-primary">${item.value.toLocaleString()}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" 
                    style={{ width: `${(item.value / 12400) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-8 w-full flex items-center justify-center gap-2 py-3 text-xs font-black uppercase tracking-widest text-primary border border-primary/20 rounded-xl hover:bg-primary/5 transition-all">
            Full Inventory Report <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200/50">
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xl font-black tracking-tight text-slate-800">Recent Orders</h3>
          <button className="text-primary font-bold text-sm hover:underline flex items-center gap-1 group">
            View All Orders <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Order ID</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Customer</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Product</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Date</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Amount</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-4 font-bold text-sm text-slate-700">{order.id}</td>
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-[10px]">
                        {order.initials}
                      </div>
                      <span className="text-sm font-semibold text-slate-700">{order.customer}</span>
                    </div>
                  </td>
                  <td className="px-8 py-4 text-sm font-medium text-slate-600">{order.product}</td>
                  <td className="px-8 py-4 text-sm text-slate-400">{order.date}</td>
                  <td className="px-8 py-4 text-sm font-black text-slate-800">{order.amount}</td>
                  <td className="px-8 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      order.statusType === 'success' ? 'bg-green-100 text-green-700' :
                      order.statusType === 'warning' ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function KPICard({ title, value, trend, isUp, icon, sparklineColor }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl relative overflow-hidden group hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 border border-slate-200/50 hover:border-primary/20">
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-500 group-hover:text-primary group-hover:bg-primary/5 transition-all">
          {icon}
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold ${
          isUp ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'
        }`}>
          {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {trend}
        </div>
      </div>
      <div>
        <h3 className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">{title}</h3>
        <p className="text-3xl font-black mt-1 text-slate-800 tracking-tighter">{value}</p>
      </div>
      
      {/* Decorative Sparkline path */}
      <div className="absolute bottom-0 left-0 w-full h-1 opacity-20 group-hover:opacity-100 transition-opacity">
        <div 
          className="h-full w-full" 
          style={{ 
            backgroundColor: sparklineColor,
            boxShadow: `0 0 20px ${sparklineColor}`
          }}
        ></div>
      </div>
    </div>
  );
}
