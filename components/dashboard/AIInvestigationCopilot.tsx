'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Loader2, 
  ShieldCheck, 
  Zap,
  Terminal,
  ChevronRight
} from 'lucide-react';
import { useDashboardStore } from '@/lib/store';
import { MOCK_CHAT_HISTORY } from '@/lib/mockData';
import { ChatMessage } from '@/lib/types';
import Card from '../ui/Card';
import Button from '../ui/Button';

const AIInvestigationCopilot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>(MOCK_CHAT_HISTORY);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const { currentRole } = useDashboardStore();

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `Analyzing signal sequence. Based on current telemetry and ${currentRole} level access, I've identified a matching pattern in our historical database. Recommend immediate escalation to high-priority triage.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        riskScore: 84,
        modelsUsed: ['Signal_X', 'Neuro_Check_v4'],
        recommendedAction: 'Isolate affected nodes'
      };
      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="col-span-12 lg:col-span-4 animate-in fade-in slide-in-from-right-4 duration-700">
      <Card title="Intelligence Copilot" className="h-[600px] flex flex-col p-0">
        <div className="bg-navy p-4 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/20 rounded-lg text-accent">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white leading-none mb-1">Guardian Copilot</h3>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-low animate-pulse" />
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Active Intelligence</span>
              </div>
            </div>
          </div>
          <div className="p-2 bg-white/5 rounded-lg text-slate-400 cursor-pointer hover:bg-white/10 transition-colors">
            <Terminal className="w-4 h-4" />
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-50/50">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center shadow-sm ${
                  msg.role === 'user' ? 'bg-navy text-white' : 'bg-white border border-slate-200 text-accent'
                }`}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                
                <div className="space-y-2">
                  <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.role === 'user' ? 'bg-navy text-white rounded-tr-none' : 'bg-white border border-slate-200 text-text-body rounded-tl-none shadow-sm'
                  }`}>
                    {msg.content}
                  </div>
                  
                  {msg.role === 'assistant' && msg.riskScore && (
                    <div className="bg-white border border-slate-100 rounded-xl p-3 shadow-sm space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-50">
                        <span className="text-[9px] font-bold text-text-muted uppercase">Risk Projection</span>
                        <span className="text-xs font-mono font-bold text-high">{msg.riskScore}%</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.modelsUsed?.map(m => (
                          <span key={m} className="px-1.5 py-0.5 bg-slate-50 text-[8px] font-bold text-text-muted rounded border border-slate-200 uppercase">{m}</span>
                        ))}
                      </div>
                      <div className="pt-2">
                        <span className="text-[9px] font-bold text-text-muted uppercase block mb-1">Recommended Action</span>
                        <div className="flex items-center justify-between p-2 bg-accent/5 rounded-lg border border-accent/10">
                          <span className="text-[10px] font-bold text-navy">{msg.recommendedAction}</span>
                          <ChevronRight className="w-3 h-3 text-accent" />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <span className={`text-[9px] font-medium text-text-muted ${msg.role === 'user' ? 'text-right' : ''} block px-1 uppercase tracking-tighter`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-accent shadow-sm">
                  <Loader2 className="w-4 h-4 animate-spin" />
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-2xl rounded-tl-none flex items-center gap-1 shadow-sm">
                  <div className="w-1 h-1 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1 h-1 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1 h-1 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-slate-100">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Ask for investigation details..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="w-full pl-4 pr-12 py-3 bg-slate-100 border-none rounded-xl text-xs focus:ring-2 focus:ring-accent/20 transition-all placeholder:text-slate-400"
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-navy text-white rounded-lg hover:bg-navy-hover transition-all"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest">Suggested:</span>
            <div className="flex gap-1.5">
              <button className="px-2 py-0.5 bg-slate-50 border border-slate-200 rounded text-[9px] font-bold text-text-body hover:bg-white transition-colors">Risk Analysis</button>
              <button className="px-2 py-0.5 bg-slate-50 border border-slate-200 rounded text-[9px] font-bold text-text-body hover:bg-white transition-colors">System Integrity</button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AIInvestigationCopilot;
