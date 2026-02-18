import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import { aiService } from '../services/aiService';
import { saveChatMessage, getChatHistory } from '../store/db';

interface Message {
  timestamp: number;
  role: 'user' | 'assistant';
  content: string;
}

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const loadHistory = async () => {
    const history = await getChatHistory();
    setMessages(history.map(h => ({ timestamp: h.timestamp, role: h.role, content: h.content })));
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      timestamp: Date.now(),
      role: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    await saveChatMessage(userMessage);

    try {
      const response = await aiService.getCompletion(input);
      const botMessage: Message = {
        timestamp: Date.now(),
        role: 'assistant',
        content: response
      };
      setMessages(prev => [...prev, botMessage]);
      await saveChatMessage(botMessage);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card flex flex-col h-[600px] w-full max-w-lg mx-auto overflow-hidden">
      <div className="p-4 gradient-bg text-white flex justify-between items-center">
        <h3 className="font-poppins font-bold">Bluestock AI Assistant</h3>
        <div className="text-xs bg-white/20 px-2 py-1 rounded">Beta</div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-primary-indigo/10 rounded-full flex items-center justify-center text-primary-indigo mb-2">
              <Bot size={32} />
            </div>
            <h4 className="font-bold text-lg">Predictive Market Intelligence</h4>
            <p className="text-xs text-muted max-w-[250px]">
              Ask me about your portfolio risks, market trends, or to explain complex financial puzzles.
            </p>
            <div className="grid grid-cols-1 gap-2 w-full mt-4">
              {[
                "Analyze my portfolio risk score",
                "Why did S&P 500 drop today?",
                "Explain RSI indicator like I'm 5",
                "What's the best strategy for inflation?"
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setInput(suggestion)}
                  className="p-3 text-xs bg-white border border-border rounded-xl hover:border-primary-indigo hover:text-primary-indigo transition-all text-left font-semibold shadow-sm"
                >
                  "{suggestion}"
                </button>
              ))}
            </div>
          </div>
        )}
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.timestamp}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm ${
                  msg.role === 'user' ? 'bg-soft-purple text-white' : 'bg-primary-indigo text-white'
                }`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={`p-3 rounded-2xl shadow-sm text-sm ${
                  msg.role === 'user' 
                    ? 'bg-primary-indigo text-white rounded-tr-none' 
                    : 'bg-white text-muted border border-border rounded-tl-none'
                }`}>
                  {msg.content}
                </div>
              </div>
            </motion.div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white p-3 rounded-2xl shadow-sm border border-border flex items-center gap-2">
                <Loader2 size={16} className="animate-spin text-primary-indigo" />
                <span className="text-xs text-muted">Analyzing market trends...</span>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 border-t border-border bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            className="flex-1 border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-indigo/20"
            placeholder="Ask about your portfolio or market trends..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={loading}
            className="w-10 h-10 gradient-bg text-white rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
