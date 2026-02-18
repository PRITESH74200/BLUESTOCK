import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import './index.css';
import Dashboard from './components/Dashboard';
import PuzzleComponent from './components/PuzzleComponent';
import AIAssistant from './components/AIAssistant';

const App = () => {
  const getLinkClass = ({ isActive }: { isActive: boolean }) => 
    isActive 
      ? "text-primary-indigo relative after:absolute after:bottom-[-22px] after:left-0 after:w-full after:h-[2px] after:bg-primary-indigo" 
      : "text-muted hover:text-primary-indigo transition-colors";

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <nav className="bg-white border-b border-border px-6 py-4 flex justify-between items-center sticky top-0 z-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 gradient-bg rounded-lg"></div>
            <span className="font-poppins font-bold text-xl tracking-tight">Bluestock</span>
          </div>
          <div className="flex gap-6 text-sm font-bold">
            <NavLink to="/" className={getLinkClass}>Dashboard</NavLink>
            <NavLink to="/puzzle" className={getLinkClass}>Daily Puzzle</NavLink>
            <NavLink to="/assistant" className={getLinkClass}>AI Assistant</NavLink>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-200"></div>
          </div>
        </nav>
        
        <main className="py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/puzzle" element={<PuzzleComponent />} />
            <Route path="/assistant" element={<AIAssistant />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
