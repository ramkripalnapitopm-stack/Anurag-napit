import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Image as ImageIcon, 
  Zap, 
  Settings, 
  LogOut, 
  Upload, 
  CheckCircle2, 
  Clock, 
  MoreVertical, 
  Download, 
  Share2, 
  Trash2, 
  Search, 
  Bell, 
  User,
  Sparkles,
  Maximize,
  Layers,
  Shield,
  Cpu
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { cn } from '../lib/utils';

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
      active 
        ? "bg-accent/10 text-accent border border-accent/20" 
        : "text-slate-400 hover:text-white hover:bg-white/5"
    )}
  >
    <Icon className={cn("w-5 h-5", active ? "text-accent" : "group-hover:scale-110 transition-transform")} />
    <span className="font-medium text-sm">{label}</span>
  </button>
);

const StatCard = ({ label, value, icon: Icon, trend }: { label: string, value: string, icon: any, trend?: string }) => (
  <div className="glass-card p-5">
    <div className="flex justify-between items-start mb-4">
      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
        <Icon className="text-accent w-5 h-5" />
      </div>
      {trend && (
        <span className="text-[10px] font-bold text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full">
          {trend}
        </span>
      )}
    </div>
    <p className="text-slate-500 text-xs uppercase tracking-wider font-bold mb-1">{label}</p>
    <p className="text-2xl font-display font-bold text-white">{value}</p>
  </div>
);

const TaskItem = ({ name, status, progress, time }: { name: string, status: 'completed' | 'processing' | 'queued', progress: number, time: string }) => (
  <div className="flex items-center gap-4 p-4 glass hover:bg-white/[0.05] transition-colors group">
    <div className="w-12 h-12 rounded-lg bg-slate-800 overflow-hidden relative flex-shrink-0">
      <img src={`https://picsum.photos/seed/${name}/100/100`} alt="Task" className="w-full h-full object-cover opacity-50" referrerPolicy="no-referrer" />
      {status === 'processing' && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full"
          />
        </div>
      )}
    </div>
    <div className="flex-grow min-w-0">
      <div className="flex justify-between items-center mb-1.5">
        <h4 className="text-sm font-medium text-white truncate">{name}</h4>
        <span className="text-[10px] text-slate-500">{time}</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex-grow h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className={cn(
              "h-full rounded-full transition-all duration-500",
              status === 'completed' ? "bg-green-500" : "bg-accent"
            )}
          />
        </div>
        <span className="text-[10px] font-bold text-slate-400 w-8">{progress}%</span>
      </div>
    </div>
    <button className="p-2 text-slate-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
      <MoreVertical className="w-4 h-4" />
    </button>
  </div>
);

export const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    // Handle file drop logic here
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 flex flex-col p-6 gap-8 bg-slate-950/50 backdrop-blur-xl z-20">
        <Link to="/" className="flex items-center gap-2 mb-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Sparkles className="text-white w-5 h-5" />
          </div>
          <span className="text-lg font-display font-bold tracking-tight text-white">
            Chitrakar<span className="text-accent">AI</span>
          </span>
        </Link>

        <div className="flex flex-col gap-2 flex-grow">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Dashboard" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
          />
          <SidebarItem 
            icon={ImageIcon} 
            label="My Library" 
            active={activeTab === 'library'} 
            onClick={() => setActiveTab('library')} 
          />
          <SidebarItem 
            icon={Zap} 
            label="Active Tasks" 
            active={activeTab === 'tasks'} 
            onClick={() => setActiveTab('tasks')} 
          />
          <SidebarItem 
            icon={Settings} 
            label="Settings" 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')} 
          />
        </div>

        <div className="pt-6 border-t border-white/10">
          <div className="glass p-4 mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Credits</span>
              <span className="text-[10px] font-bold text-accent">8 / 10</span>
            </div>
            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden mb-3">
              <div className="h-full w-[80%] bg-accent rounded-full" />
            </div>
            <button className="w-full py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-bold rounded-lg transition-colors">
              Upgrade Plan
            </button>
          </div>
          <SidebarItem icon={LogOut} label="Sign Out" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-slate-950/20 backdrop-blur-md z-10">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search images, tasks..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-accent/50 transition-colors"
            />
          </div>
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-background" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-white/10">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-white">Alex Rivera</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Pro Member</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center overflow-hidden">
                <img src="https://picsum.photos/seed/alex/100/100" alt="Avatar" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-grow overflow-y-auto p-8">
          <div className="grid lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <StatCard label="Processed" value="1,284" icon={ImageIcon} trend="+12%" />
                <StatCard label="Avg. Accuracy" value="99.4%" icon={CheckCircle2} trend="+0.2%" />
                <StatCard label="Time Saved" value="42h" icon={Clock} trend="+5h" />
              </div>

              {/* Upload Zone */}
              <div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={cn(
                  "glass-card border-dashed border-2 p-12 text-center transition-all duration-300",
                  isDragging ? "border-accent bg-accent/5 scale-[1.01]" : "border-white/10"
                )}
              >
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Upload className="text-accent w-8 h-8" />
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-2">Drop your images here</h3>
                <p className="text-slate-400 text-sm mb-8">Supports JPG, PNG, WEBP up to 25MB</p>
                <button className="btn-primary px-10">Browse Files</button>
              </div>

              {/* Real-time Preview */}
              <div className="glass-card overflow-hidden p-0">
                <div className="p-5 border-b border-white/10 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Sparkles className="text-accent w-4 h-4" />
                    </div>
                    <h3 className="font-display font-bold text-white">Real-time Preview</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 glass hover:bg-white/10 text-slate-400 hover:text-white transition-colors rounded-lg">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-2 glass hover:bg-white/10 text-slate-400 hover:text-white transition-colors rounded-lg">
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 glass hover:bg-white/10 text-slate-400 hover:text-red-400 transition-colors rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <BeforeAfterSlider
                    beforeImage="https://picsum.photos/seed/preview-low/1200/800?blur=4"
                    afterImage="https://picsum.photos/seed/preview-low/1200/800"
                    className="aspect-video"
                  />
                  <div className="grid grid-cols-4 gap-4 mt-6">
                    {[
                      { icon: Maximize, label: '4K Upscale', active: true },
                      { icon: Layers, label: 'Denoise', active: true },
                      { icon: Shield, label: 'Face Fix', active: false },
                      { icon: Cpu, label: 'Restore', active: false },
                    ].map((tool) => (
                      <button 
                        key={tool.label}
                        className={cn(
                          "flex flex-col items-center gap-2 p-3 rounded-xl border transition-all",
                          tool.active 
                            ? "bg-accent/10 border-accent/30 text-accent" 
                            : "bg-white/5 border-white/10 text-slate-500 hover:bg-white/10"
                        )}
                      >
                        <tool.icon className="w-5 h-5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">{tool.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar - Active Tasks */}
            <div className="space-y-8">
              <div className="glass-card h-full flex flex-col p-0">
                <div className="p-5 border-b border-white/10 flex justify-between items-center">
                  <h3 className="font-display font-bold text-white">Active Tasks</h3>
                  <span className="text-[10px] font-bold text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full">4 Running</span>
                </div>
                <div className="flex-grow overflow-y-auto p-4 space-y-3">
                  <TaskItem name="mountain_landscape.jpg" status="processing" progress={64} time="2m ago" />
                  <TaskItem name="portrait_session_01.png" status="completed" progress={100} time="5m ago" />
                  <TaskItem name="product_shot_v2.webp" status="processing" progress={28} time="8m ago" />
                  <TaskItem name="vintage_restoration.jpg" status="queued" progress={0} time="12m ago" />
                  <TaskItem name="architecture_night.png" status="completed" progress={100} time="15m ago" />
                </div>
                <div className="p-4 border-t border-white/10">
                  <button className="w-full btn-secondary py-3 text-sm">View All History</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
