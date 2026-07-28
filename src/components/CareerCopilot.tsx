import React, { useState } from 'react';
import { UserProfile, CopilotMessage } from '../types';
import {
  MessageSquare,
  Send,
  Sparkles,
  Bot,
  User,
  Zap,
  HelpCircle,
  Briefcase,
  TrendingUp,
  RefreshCw
} from 'lucide-react';

interface CareerCopilotProps {
  currentUser: UserProfile;
}

export const CareerCopilot: React.FC<CareerCopilotProps> = ({ currentUser }) => {
  const [messages, setMessages] = useState<CopilotMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: `Hello ${currentUser.fullName.split(' ')[0] || 'there'}! I am AQENIS AI Career Copilot & Salary Negotiation Coach. How can I assist you today? You can ask me about counter-offer scripts, salary benchmarks for ${currentUser.desiredRole || 'your target role'}, or strategies to transition into Senior/Staff tiers.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickPrompts = [
    'Negotiation: How do I request a 15% increase on a job offer?',
    'Skills: What system design topics should I master for Staff Engineer?',
    'Compensation: How do I evaluate equity / stock options vs base salary?',
    'Counter-Offer: What is a polite script for a counter offer?'
  ];

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: CopilotMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/career-copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          userContext: {
            desiredRole: currentUser.desiredRole,
            currentRole: currentUser.currentRole,
            skills: currentUser.skills,
            experience: currentUser.yearsExperience,
            country: currentUser.country
          }
        })
      });

      const data = await res.json();

      const assistantMsg: CopilotMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.reply || 'Focusing on quantifiable metrics and architectural impact is key during salary negotiations.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Copilot error:', err);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 text-white border border-white/5 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Gemini 3.6 Flash Server-Side Copilot</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            AI Career Coach & <span className="text-cyan-400">Negotiation Advisor</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Get personalized advice on salary negotiations, counter-offer tactics, interview preparation, and level advancements tailored to your exact profile.
          </p>
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
          <Zap className="w-3.5 h-3.5 text-amber-400" /> Suggested Prompts:
        </span>
        {quickPrompts.map((qp, idx) => (
          <button
            key={idx}
            onClick={() => sendMessage(qp)}
            className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#0D1117] border border-white/10 text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
          >
            {qp}
          </button>
        ))}
      </div>

      {/* Chat Box */}
      <div className="bg-[#0D1117] rounded-3xl border border-white/5 shadow-2xl overflow-hidden flex flex-col h-[520px]">
        {/* Thread */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.sender === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                msg.sender === 'user'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-indigo-600 text-white'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-cyan-500 text-slate-950 font-medium rounded-tr-none'
                  : 'bg-slate-900/80 text-slate-100 rounded-tl-none border border-white/10'
              }`}>
                <p className="whitespace-pre-wrap">{msg.text}</p>
                <span className={`text-[10px] mt-1.5 block ${
                  msg.sender === 'user' ? 'text-slate-900/70 text-right font-bold' : 'text-slate-400'
                }`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-slate-400 pl-11">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>AQENIS Copilot is formulating strategic advice...</span>
            </div>
          )}
        </div>

        {/* Input Form */}
        <form
          onSubmit={e => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="p-4 border-t border-white/5 bg-slate-900/60 flex gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask about salary negotiation, counter-offers, or career leveling..."
            className="flex-1 px-4 py-3 rounded-xl border border-white/10 bg-slate-900 text-slate-100 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="px-6 py-3 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};
