import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { TrendingUp, TrendingDown, DollarSign, PieChart, Activity, Zap } from 'lucide-react';
import Heatmap from './Heatmap';
import StreakIndicator from './StreakIndicator';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Dashboard: React.FC = () => {
  const chartData = {
    labels: ['9:30', '10:30', '11:30', '12:30', '1:30', '2:30', '3:30'],
    datasets: [
      {
        label: 'Portfolio Value',
        data: [100000, 102500, 101200, 104500, 103800, 106200, 108400],
        fill: true,
        borderColor: '#414BEA',
        backgroundColor: 'rgba(65, 75, 234, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Good morning, Pritesh</h1>
          <p className="text-muted">Here's what's happening in your portfolio today.</p>
        </div>
        <StreakIndicator streak={12} />
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 border-l-4 border-l-primary-indigo">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-primary-indigo/10 rounded-lg text-primary-indigo">
              <DollarSign size={20} />
            </div>
            <span className="text-xs font-bold text-success flex items-center gap-1">
              <TrendingUp size={12} /> +2.4%
            </span>
          </div>
          <p className="text-xs text-muted uppercase tracking-wider font-bold">Total Balance</p>
          <h2 className="text-2xl font-bold">$124,592.00</h2>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-success">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-success/10 rounded-lg text-success">
              <PieChart size={20} />
            </div>
          </div>
          <p className="text-xs text-muted uppercase tracking-wider font-bold">P&L (Today)</p>
          <h2 className="text-2xl font-bold text-success">+$2,840.12</h2>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-soft-purple">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-soft-purple/10 rounded-lg text-soft-purple">
              <Activity size={20} />
            </div>
          </div>
          <p className="text-xs text-muted uppercase tracking-wider font-bold">Active Orders</p>
          <h2 className="text-2xl font-bold">14</h2>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-accent-blue">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-accent-blue/10 rounded-lg text-accent-blue">
              <Zap size={20} />
            </div>
          </div>
          <p className="text-xs text-muted uppercase tracking-wider font-bold">Risk Score</p>
          <h2 className="text-2xl font-bold">6.8/10</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold">Portfolio Performance</h3>
            <div className="flex gap-2">
              {['1D', '1W', '1M', '1Y', 'ALL'].map((p) => (
                <button 
                  key={p} 
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                    p === '1D' ? 'gradient-bg text-white' : 'text-muted hover:bg-gray-100'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="h-[300px]">
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>

        {/* Watchlist */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold mb-6">Watchlist</h3>
          <div className="space-y-4">
            {[
              { sym: 'AAPL', name: 'Apple Inc.', price: '185.92', change: '+1.2%' },
              { sym: 'TSLA', name: 'Tesla, Inc.', price: '202.14', change: '-2.4%' },
              { sym: 'BTC', name: 'Bitcoin', price: '52,142', change: '+0.5%' },
              { sym: 'ETH', name: 'Ethereum', price: '2,842.10', change: '+3.1%' },
            ].map((stock) => (
              <div key={stock.sym} className="flex justify-between items-center p-2 hover:bg-gray-50 rounded-lg transition-all cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-bold text-xs">
                    {stock.sym[0]}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{stock.sym}</p>
                    <p className="text-[10px] text-muted">{stock.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm">${stock.price}</p>
                  <p className={`text-[10px] font-bold ${stock.change.startsWith('+') ? 'text-success' : 'text-alert'}`}>
                    {stock.change}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 border border-dashed border-border rounded-lg text-xs font-bold text-muted hover:bg-gray-50 transition-all">
            + Add to Watchlist
          </button>
        </div>
      </div>

      {/* Heatmap Section */}
      <Heatmap data={{ '2026-02-18': 4, '2026-02-17': 2, '2026-02-16': 3 }} year={2026} />

      {/* AI Assistant Callout */}
      <div className="gradient-bg p-8 rounded-fintech text-white flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Unlock Deep Market Insights</h2>
          <p className="opacity-80 max-w-md">Our AI analyzed your recent activity. It detected high exposure to volatility in your tech holdings. Ask the assistant for a rebalancing strategy.</p>
        </div>
        <a href="/assistant" className="bg-white text-primary-indigo px-8 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition-all">
          Chat with AI Insight
        </a>
      </div>
    </div>
  );
};

export default Dashboard;
