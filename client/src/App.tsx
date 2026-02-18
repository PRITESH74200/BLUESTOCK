import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Zap, 
  BookOpen, 
  Users, 
  Settings,
  Bell,
  Search,
  Menu,
  X
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import AIAssistant from './components/AIAssistant';
import PuzzleComponent from './components/PuzzleComponent';

const App: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <Router>
      <div className="flex min-h-screen bg-background text-muted">
        {/* Sidebar */}
        <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-border transition-all duration-300 flex flex-col fixed h-full z-20`}>
          <div className="p-6 flex items-center gap-3">
            <div className="w-8 h-8 gradient-bg rounded-lg shadow-lg flex-shrink-0" />
            {isSidebarOpen && <span className="text-xl font-bold font-poppins text-primary-dark">Bluestock</span>}
          </div>

          <nav className="flex-1 px-4 space-y-2 mt-4">
            <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" to="/" active isOpen={isSidebarOpen} />
            <SidebarItem icon={<Zap size={20} />} label="Daily Puzzle" to="/puzzle" isOpen={isSidebarOpen} />
            <SidebarItem icon={<MessageSquare size={20} />} label="AI Assistant" to="/ai" isOpen={isSidebarOpen} />
            <SidebarItem icon={<BookOpen size={20} />} label="Learn" to="/learn" isOpen={isSidebarOpen} />
            <SidebarItem icon={<Users size={20} />} label="Community" to="/community" isOpen={isSidebarOpen} />
            <SidebarItem icon={<Settings size={20} />} label="Settings" to="/settings" isOpen={isSidebarOpen} />
          </nav>

          <div className="p-4 border-t border-border">
            {isSidebarOpen && (
              <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 bg-soft-purple rounded-full" />
                <div>
                  <p className="text-xs font-bold text-primary-dark">Pritesh</p>
                  <p className="text-[10px] text-muted">Pro Plan</p>
                </div>
              </div>
            )}
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="w-full mt-4 flex justify-center text-muted hover:text-primary-indigo"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className={`flex-1 ${isSidebarOpen ? 'ml-64' : 'ml-20'} transition-all duration-300`}>
          {/* Top Bar */}
          <header className="h-20 bg-white/50 backdrop-blur-md border-b border-border flex items-center justify-between px-8 sticky top-0 z-10">
            <div className="relative w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
              <input 
                type="text" 
                placeholder="Search markets, courses, or community..."
                className="w-full bg-gray-100/50 border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary-indigo/20 transition-all"
              />
            </div>
            <div className="flex items-center gap-4">
              <button className="relative w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-muted hover:bg-gray-50 transition-all">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-alert rounded-full border-2 border-white" />
              </button>
              <Link to="/ai" className="btn-primary py-2 px-6 flex items-center gap-2 text-sm">
                <Zap size={16} fill="white" /> Ask AI
              </Link>
            </div>
          </header>

          <div className="p-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/puzzle" element={<PuzzleComponent />} />
              <Route path="/ai" element={<AIAssistant />} />
              <Route path="*" element={<div className="font-bold text-center py-20">Coming Soon: Part of Production Roadmap</div>} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
};

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  to: string;
  active?: boolean;
  isOpen: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, to, isOpen }) => (
  <Link 
    to={to}
    className={`flex items-center gap-4 p-3 rounded-xl transition-all hover:bg-primary-indigo hover:text-white group`}
  >
    <div className="flex-shrink-0 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    {isOpen && <span className="text-sm font-bold uppercase tracking-wider">{label}</span>}
  </Link>
);

export default App;
