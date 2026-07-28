import React, { useState } from 'react';
import {
  Globe,
  Calculator,
  Compass,
  DollarSign,
  TrendingUp,
  BarChart3,
  PieChart,
  ShieldCheck,
  Building,
  Zap,
  Layers,
  Sparkles
} from 'lucide-react';
import { UserProfile } from '../types';

interface MarketAndFinancialsProps {
  currentUser: UserProfile;
}

export const MarketAndFinancials: React.FC<MarketAndFinancialsProps> = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState<'map' | 'twin' | 'financials'>('map');

  // Digital Twin state
  const [twinRole, setTwinRole] = useState<'staff' | 'manager' | 'founder'>('staff');

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 text-white border border-white/5 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Global Market & Wealth Intelligence</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Global Salary Map & <span className="text-cyan-400">Career Digital Twin</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Simulate alternative career paths (Staff Engineer vs. Engineering Manager vs. Startup Founder), estimate net wealth trajectories, and compare international tax & cost of living indices.
          </p>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/5 pb-4">
        <button
          onClick={() => setActiveTab('map')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'map'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-[#0D1117] text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>Global Tech Hubs Heatmap</span>
        </button>

        <button
          onClick={() => setActiveTab('twin')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'twin'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-[#0D1117] text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>AI Career Digital Twin</span>
        </button>

        <button
          onClick={() => setActiveTab('financials')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'financials'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-[#0D1117] text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>Retirement & Founder Income Planner</span>
        </button>
      </div>

      {/* TAB 1: GLOBAL SALARY HEATMAP */}
      {activeTab === 'map' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <div>
              <h3 className="font-bold text-xl text-white flex items-center gap-2">
                <Globe className="w-5 h-5 text-cyan-400" /> International Salary & Cost of Living Heatmap
              </h3>
              <p className="text-xs text-slate-400">Purchasing power parity and tax rates across major global engineering hubs.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-2">
              <span className="text-[10px] text-cyan-400 font-bold uppercase">San Francisco / Silicon Valley</span>
              <div className="text-2xl font-black text-white">$215,000 USD</div>
              <p className="text-[11px] text-slate-400">Est Tax: 34% • COL Index: 140 (Base)</p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-2">
              <span className="text-[10px] text-indigo-400 font-bold uppercase">London, United Kingdom</span>
              <div className="text-2xl font-black text-white">£115,000 GBP</div>
              <p className="text-[11px] text-slate-400">Est Tax: 38% • COL Index: 92</p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-2">
              <span className="text-[10px] text-emerald-400 font-bold uppercase">Zurich, Switzerland</span>
              <div className="text-2xl font-black text-white">CHF 185,000</div>
              <p className="text-[11px] text-slate-400">Est Tax: 18% • COL Index: 128 (Highest Net)</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CAREER DIGITAL TWIN */}
      {activeTab === 'twin' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <div>
              <h3 className="font-bold text-xl text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-cyan-400" /> AI Career Path Digital Twin Simulator
              </h3>
              <p className="text-xs text-slate-400">Simulate 5-year financial and career growth trajectories across 3 distinct career paths.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => setTwinRole('staff')}
              className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                twinRole === 'staff' ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400' : 'bg-slate-900/40 border-white/5 text-slate-300'
              }`}
            >
              <h4 className="font-extrabold text-sm text-white">Path A: Principal Engineer</h4>
              <p className="text-xs text-slate-400 mt-1">Deep technical track. High autonomy, lower administrative overhead.</p>
              <div className="text-lg font-black text-cyan-400 mt-2">$280k - $360k / yr</div>
            </button>

            <button
              onClick={() => setTwinRole('manager')}
              className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                twinRole === 'manager' ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400' : 'bg-slate-900/40 border-white/5 text-slate-300'
              }`}
            >
              <h4 className="font-extrabold text-sm text-white">Path B: Director of Engineering</h4>
              <p className="text-xs text-slate-400 mt-1">Management track. High leadership, team scaling & strategy.</p>
              <div className="text-lg font-black text-emerald-400 mt-2">$310k - $420k / yr</div>
            </button>

            <button
              onClick={() => setTwinRole('founder')}
              className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                twinRole === 'founder' ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400' : 'bg-slate-900/40 border-white/5 text-slate-300'
              }`}
            >
              <h4 className="font-extrabold text-sm text-white">Path C: AI Startup Founder</h4>
              <p className="text-xs text-slate-400 mt-1">Venture track. High risk, uncapped equity upside.</p>
              <div className="text-lg font-black text-amber-400 mt-2">$120k Base + Uncapped Equity</div>
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: FINANCIALS & RETIREMENT */}
      {activeTab === 'financials' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <div>
              <h3 className="font-bold text-xl text-white flex items-center gap-2">
                <Calculator className="w-5 h-5 text-cyan-400" /> Retirement Wealth & Freelance Estimator
              </h3>
              <p className="text-xs text-slate-400">Forecast net worth growth and retirement milestone timelines based on compound returns.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10">
              <span className="text-[10px] text-slate-400 font-bold uppercase">5-Year Projected Savings</span>
              <div className="text-2xl font-black text-cyan-400 my-1">$485,000 USD</div>
              <span className="text-[10px] text-slate-400">Assuming 35% savings rate</span>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10">
              <span className="text-[10px] text-slate-400 font-bold uppercase">10-Year Compound Net Worth</span>
              <div className="text-2xl font-black text-emerald-400 my-1">$1,650,000 USD</div>
              <span className="text-[10px] text-emerald-400 font-bold">7% Annualized Market Return</span>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Freelance Hourly Benchmark</span>
              <div className="text-2xl font-black text-amber-400 my-1">$140 / hour</div>
              <span className="text-[10px] text-slate-400">Equivalent to $280k annual</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
