import { 
  LayoutDashboard, Search, Bell, Settings, LogOut, 
  BookMarked, Clock, BarChart3, TrendingUp, Plus, MoreVertical,
  ChevronRight, Brain, UserCircle, Cpu, FileText, Code, BookOpen, Globe
} from 'lucide-react';
import { motion } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';

const data = [
  { name: 'Mon', usage: 40 },
  { name: 'Tue', usage: 30 },
  { name: 'Wed', usage: 65 },
  { name: 'Thu', usage: 45 },
  { name: 'Fri', usage: 90 },
  { name: 'Sat', usage: 70 },
  { name: 'Sun', usage: 85 },
];

export const Dashboard = () => {
  return (
    <div className="flex min-h-screen bg-dark-bg">
      {/* Sidebar */}
      <aside className="w-64 border-r border-glass-border hidden lg:flex flex-col p-6 space-y-8 bg-dark-bg/50 sticky top-0 h-screen">
        <Link to="/" className="flex items-center gap-2 px-2">
          <div className="w-8 h-8 premium-gradient rounded flex items-center justify-center">
            <Brain className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-display font-bold">BrainyAI</span>
        </Link>

        <nav className="flex-1 space-y-1">
          {[
            { icon: LayoutDashboard, label: 'Overview', active: true },
            { icon: BookMarked, label: 'Saved Notes' },
            { icon: Clock, label: 'Recent Activity' },
            { icon: BarChart3, label: 'Analytics' },
            { icon: Settings, label: 'Settings' },
          ].map((item, idx) => (
            <button 
              key={idx}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${item.active ? 'bg-brand-blue/10 text-brand-blue border border-brand-blue/20' : 'text-gray-400 hover:text-white hover:bg-glass-white'}`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 glass-card bg-brand-blue/5 border-brand-blue/20 space-y-4">
           <div className="w-8 h-8 rounded-full bg-brand-blue/20 flex items-center justify-center">
             <TrendingUp className="w-4 h-4 text-brand-blue" />
           </div>
           <div className="space-y-1">
             <p className="text-sm font-semibold">Scholar Pro</p>
             <p className="text-xs text-gray-500">85% of monthly AI credits used</p>
           </div>
           <div className="w-full bg-glass-white h-1.5 rounded-full overflow-hidden">
             <div className="bg-brand-blue h-full w-[85%]" />
           </div>
           <button className="w-full text-xs font-bold text-brand-blue hover:underline">Upgrade Plan</button>
        </div>

        <button className="flex items-center gap-3 px-3 py-3 text-gray-500 hover:text-red-400 transition-colors mt-auto">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Header */}
        <header className="h-20 border-b border-glass-border px-8 flex items-center justify-between sticky top-0 bg-dark-bg/80 backdrop-blur-md z-20">
          <div className="relative w-96 max-w-sm hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Quick search notes..." 
              className="w-full bg-glass-white border border-glass-border rounded-full py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-blue"
            />
          </div>
          <div className="flex items-center gap-6">
            <div className="flex gap-2">
              <button className="p-2 text-gray-400 hover:text-white relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-brand-blue rounded-full" />
              </button>
            </div>
            <div className="h-8 w-px bg-glass-border" />
            <div className="flex items-center gap-3">
               <div className="text-right hidden sm:block">
                 <p className="text-sm font-semibold">Aneeb Rehman</p>
                 <p className="text-[10px] text-gray-500 uppercase tracking-wider">Scholar Account</p>
               </div>
               <div className="w-10 h-10 rounded-xl premium-gradient flex items-center justify-center border border-white/20">
                 <UserCircle className="text-white w-6 h-6" />
               </div>
            </div>
          </div>
        </header>

        <div className="p-8 space-y-10">
          <div className="flex flex-col md:flex-row justify-between gap-6 md:items-end">
            <div>
              <p className="text-brand-blue font-medium mb-1 uppercase tracking-widest text-xs">Overview Dashboard</p>
              <h1 className="text-3xl font-display">Welcome back, <span className="text-gradient">Aneeb!</span> 👋</h1>
            </div>
            <div className="flex gap-3">
               <Link to="/tools" className="btn-primary !py-2.5 !px-5 text-sm">
                 <Plus className="w-4 h-4" /> Create New Notes
               </Link>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Saved Notes', val: '128', change: '+12%', icon: BookMarked, col: 'brand-blue' },
              { label: 'AI Requests', val: '1,420', change: '+34%', icon: Cpu, col: 'brand-purple' },
              { label: 'Time Saved', val: '42h', change: '+8h', icon: Clock, col: 'emerald-500' },
              { label: 'Subject Score', val: '94%', change: '+4%', icon: TrendingUp, col: 'orange-500' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 border-white/5 space-y-4"
              >
                <div className="flex justify-between items-start">
                  <div className={`p-2 rounded-lg bg-${stat.col}/10 text-${stat.col}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">{stat.change}</span>
                </div>
                <div>
                   <p className="text-2xl font-bold">{stat.val}</p>
                   <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chart Area */}
            <div className="lg:col-span-2 glass-card p-8 border-white/5 space-y-8">
               <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">Learning Activity</h3>
                  <div className="flex gap-2">
                    <button className="text-xs px-3 py-1 rounded-md bg-white/5 text-gray-300">Week</button>
                    <button className="text-xs px-3 py-1 rounded-md bg-brand-blue text-white">Month</button>
                  </div>
               </div>
               <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#6b7280', fontSize: 12 }} 
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#6b7280', fontSize: 12 }} 
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                        itemStyle={{ color: '#3b82f6' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="usage" 
                        stroke="#3b82f6" 
                        strokeWidth={4} 
                        fillOpacity={1} 
                        fill="url(#colorUsage)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
               </div>
            </div>

            {/* Recent Items */}
            <div className="glass-card p-8 border-white/5 space-y-6">
               <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">Recent History</h3>
                  <button className="text-xs text-brand-blue hover:underline">View All</button>
               </div>
               <div className="space-y-4">
                  {[
                    { title: 'Intro to Quantum Computing', date: '2 hours ago', icon: FileText, color: 'text-blue-500' },
                    { title: 'Deep Learning with Python', date: '5 hours ago', icon: Code, color: 'text-emerald-500' },
                    { title: 'Database Normalization PDF', date: 'Yesterday', icon: BookOpen, color: 'text-purple-500' },
                    { title: 'Urdu Explanation of Java OOP', date: 'Yesterday', icon: Globe, color: 'text-orange-500' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer">
                       <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg bg-glass-white ${item.color}`}>
                             <item.icon className="w-4 h-4" />
                          </div>
                          <div>
                             <p className="text-sm font-medium group-hover:text-white transition-colors">{item.title}</p>
                             <p className="text-[10px] text-gray-500">{item.date}</p>
                          </div>
                       </div>
                       <MoreVertical className="w-4 h-4 text-gray-600 group-hover:text-gray-400" />
                    </div>
                  ))}
               </div>
               <div className="pt-4">
                  <button className="w-full py-3 glass-card bg-brand-blue/5 border-brand-blue/20 text-brand-blue text-sm font-bold flex items-center justify-center gap-2 group">
                    Schedule Review Session <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
               </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
