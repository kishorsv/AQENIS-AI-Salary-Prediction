import React, { useState } from 'react';
import {
  Brain,
  AlertTriangle,
  Award,
  TrendingUp,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Layers,
  Sparkles,
  Zap,
  Target
} from 'lucide-react';
import { UserProfile } from '../types';

interface SkillGapAndRiskProps {
  currentUser: UserProfile;
}

export const SkillGapAndRisk: React.FC<SkillGapAndRiskProps> = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState<'gap' | 'risk' | 'promotion'>('gap');

  // Skill Gap State
  const missingTechSkills = [
    { name: 'Distributed Systems & Microservices', priority: 95, estHours: 40 },
    { name: 'Kubernetes & Helm Deployments', priority: 88, estHours: 25 },
    { name: 'PyTorch / ML Model Training', priority: 82, estHours: 35 },
    { name: 'System Design Architecture', priority: 92, estHours: 30 }
  ];

  const missingSoftSkills = [
    { name: 'Executive Technical Communication', priority: 90 },
    { name: 'Cross-functional Architecture Governance', priority: 85 }
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 text-white border border-white/5 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <Brain className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Skill Gap & Career Risk Intelligence</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Skill Gap Audit & <span className="text-cyan-400">Promotion Readiness</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Identify exact missing competencies for your target role, audit automation/layoff risk indicators, and compute your promotion readiness index.
          </p>
        </div>
      </div>

      {/* Sub-Nav */}
      <div className="flex flex-wrap gap-2 border-b border-white/5 pb-4">
        <button
          onClick={() => setActiveTab('gap')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'gap'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-[#0D1117] text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <Target className="w-4 h-4" />
          <span>AI Skill Gap Analyzer</span>
        </button>

        <button
          onClick={() => setActiveTab('risk')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'risk'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-[#0D1117] text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Career Stability & Automation Risk</span>
        </button>

        <button
          onClick={() => setActiveTab('promotion')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'promotion'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-[#0D1117] text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Promotion Predictor & Readiness</span>
        </button>
      </div>

      {/* SECTION 1: SKILL GAP ANALYZER */}
      {activeTab === 'gap' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Missing Technical Skills */}
          <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-cyan-400" /> Missing Technical Skills for {currentUser.desiredRole || 'Staff Role'}
              </h3>
              <span className="text-xs font-bold text-cyan-400">4 Core Gaps</span>
            </div>

            <div className="space-y-4">
              {missingTechSkills.map(s => (
                <div key={s.name} className="p-4 rounded-2xl bg-slate-900/50 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold text-white">{s.name}</span>
                    <span className="text-amber-400 font-bold flex items-center gap-1">
                      <Clock className="w-3 h-3" /> ~{s.estHours} hrs required
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-cyan-400 h-full rounded-full" style={{ width: `${s.priority}%` }} />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Priority Weight: {s.priority}%</span>
                    <span>High Demand Skill</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills & Learning Priority */}
          <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" /> Leadership & Soft Skills Focus
              </h3>
            </div>

            <div className="space-y-4">
              {missingSoftSkills.map(s => (
                <div key={s.name} className="p-4 rounded-2xl bg-slate-900/50 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-200">{s.name}</span>
                    <span className="text-cyan-400 font-bold">Priority: {s.priority}%</span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Essential for staff/principal engineering levels to lead multi-team architecture decisions.
                  </p>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 space-y-2">
              <h4 className="font-bold text-sm text-cyan-400">AI Upskilling Roadmap Summary</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                By dedicating 5 hours per week over 12 weeks to Distributed Systems and System Architecture, your skill match for <strong className="text-white">{currentUser.desiredRole}</strong> increases from <strong className="text-cyan-400">76% to 94%</strong>.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: CAREER RISK ANALYSIS */}
      {activeTab === 'risk' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-8">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <div>
              <h3 className="font-bold text-xl text-white flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-cyan-400" /> AI Career Risk & Automation Assessment
              </h3>
              <p className="text-xs text-slate-400">Evaluate overall role stability, industry demand trends, and AI automation resilience.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Job Stability Score</span>
              <div className="text-3xl font-black text-emerald-400 my-1">92 / 100</div>
              <span className="text-[10px] text-emerald-400 font-bold">Very High Stability</span>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase">AI Automation Risk</span>
              <div className="text-3xl font-black text-cyan-400 my-1">14%</div>
              <span className="text-[10px] text-slate-400">Low Threat (High Complexity)</span>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Layoff Risk Estimate</span>
              <div className="text-3xl font-black text-amber-400 my-1">8%</div>
              <span className="text-[10px] text-slate-400">Low Sector Volatility</span>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Industry Outlook</span>
              <div className="text-3xl font-black text-indigo-400 my-1">Bullish</div>
              <span className="text-[10px] text-indigo-300 font-bold">Strong Market Growth</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase text-slate-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Career Resilience Recommendations
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/40 border border-white/5 space-y-1">
                <span className="font-bold text-sm text-white">Deepen Cloud Infrastructure</span>
                <p className="text-xs text-slate-400">Kubernetes and serverless infrastructure skills are highly resistant to standard AI code generators.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/40 border border-white/5 space-y-1">
                <span className="font-bold text-sm text-white">System Design & Security</span>
                <p className="text-xs text-slate-400">High-level architecture decisions and security governance require human engineering judgment.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/40 border border-white/5 space-y-1">
                <span className="font-bold text-sm text-white">AI/ML Integration</span>
                <p className="text-xs text-slate-400">Engineers capable of embedding generative models directly into production systems command top market premiums.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: PROMOTION PREDICTOR */}
      {activeTab === 'promotion' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-8">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <div>
              <h3 className="font-bold text-xl text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-cyan-400" /> Promotion Readiness & Leveling Predictor
              </h3>
              <p className="text-xs text-slate-400">Forecast promotion timelines and leadership potential based on current deliverables.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase">Promotion Readiness</span>
              <div className="text-4xl font-black text-cyan-400">82%</div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-cyan-400 h-full rounded-full" style={{ width: '82%' }} />
              </div>
              <p className="text-[11px] text-slate-400">Estimated Timeline: <strong className="text-white">6 - 9 Months</strong></p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase">Leadership Potential Index</span>
              <div className="text-4xl font-black text-emerald-400">88/100</div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-400 h-full rounded-full" style={{ width: '88%' }} />
              </div>
              <p className="text-[11px] text-slate-400">High Mentorship & Governance capability</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase">Estimated Salary Bump</span>
              <div className="text-4xl font-black text-amber-400">+28%</div>
              <p className="text-[11px] text-slate-400">Projected Base: <strong className="text-white">${Math.round((currentUser.expectedSalary || 185000) * 1.28).toLocaleString()} USD</strong></p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
