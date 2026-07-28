import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Flame,
  Award,
  Calendar,
  Clock,
  Target,
  Sparkles,
  BarChart,
  ChevronRight
} from 'lucide-react';

export const LearningAssistant: React.FC = () => {
  const [streakDays, setStreakDays] = useState(14);
  const [certifications, setCertifications] = useState([
    { name: 'AWS Certified Solutions Architect', status: 'Completed', date: 'Jan 2025' },
    { name: 'CKAD (Certified Kubernetes Application Developer)', status: 'In Progress', progress: 65 },
    { name: 'Google Cloud Professional Cloud Architect', status: 'Planned', progress: 0 }
  ]);

  const [dailyTasks, setDailyTasks] = useState([
    { id: '1', title: 'Review Distributed Consensus Protocols (Raft & Paxos)', completed: true, time: '25 mins' },
    { id: '2', title: 'Solve 1 Advanced System Design Challenge (Rate Limiter)', completed: true, time: '40 mins' },
    { id: '3', title: 'Practice React 19 Concurrent Rendering Patterns', completed: false, time: '30 mins' },
    { id: '4', title: 'Build a Dockerized Microservice with gRPC', completed: false, time: '45 mins' }
  ]);

  const toggleTask = (id: string) => {
    setDailyTasks(dailyTasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 text-white border border-white/5 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Personal Skill & Certification Tracker</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Daily Learning Assistant & <span className="text-cyan-400">Streak Tracker</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Stay consistent with personalized daily study plans, weekly system design challenges, and official cloud certification milestones.
          </p>
        </div>
      </div>

      {/* Streak & Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-[#0D1117] border border-white/5 shadow-2xl flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Flame className="w-7 h-7 fill-amber-400 text-amber-400" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase">Active Study Streak</span>
            <div className="text-2xl font-black text-white">{streakDays} Consecutive Days</div>
            <span className="text-[10px] text-amber-400 font-bold">Top 5% Consistency</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-[#0D1117] border border-white/5 shadow-2xl flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
            <Award className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase">Certifications Active</span>
            <div className="text-2xl font-black text-white">2 Earned / 1 In Progress</div>
            <span className="text-[10px] text-cyan-400 font-bold">AWS & GCP Path</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-[#0D1117] border border-white/5 shadow-2xl flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase">Weekly Goal Progress</span>
            <div className="text-2xl font-black text-white">85% Completed</div>
            <span className="text-[10px] text-emerald-400 font-bold">On Schedule</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Daily Learning Checklist */}
        <div className="lg:col-span-7 bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <div>
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-cyan-400" /> Today's Personalized Learning Plan
              </h3>
              <p className="text-xs text-slate-400">Complete daily tasks to maintain your study streak and level up your target role skills.</p>
            </div>
            <span className="text-xs font-bold text-cyan-400">July 28, 2026</span>
          </div>

          <div className="space-y-3">
            {dailyTasks.map(t => (
              <div
                key={t.id}
                onClick={() => toggleTask(t.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  t.completed
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-slate-900/40 border-white/5 text-slate-200 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className={`w-5 h-5 shrink-0 ${t.completed ? 'text-emerald-400' : 'text-slate-600'}`} />
                  <span className={`text-xs font-medium ${t.completed ? 'line-through text-slate-400' : ''}`}>{t.title}</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 shrink-0">
                  <Clock className="w-3 h-3 text-cyan-400" /> {t.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Certification Tracker */}
        <div className="lg:col-span-5 bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <h3 className="font-bold text-lg text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" /> Cloud & Architecture Certifications
            </h3>
          </div>

          <div className="space-y-4">
            {certifications.map(c => (
              <div key={c.name} className="p-4 rounded-2xl bg-slate-900/50 border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{c.name}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    c.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                  }`}>
                    {c.status}
                  </span>
                </div>
                {c.status === 'In Progress' && (
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-cyan-400 h-full rounded-full" style={{ width: `${c.progress}%` }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
