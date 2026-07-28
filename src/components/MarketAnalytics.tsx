import React, { useState } from 'react';
import { TOP_MARKET_SKILLS, LOCATION_MULTIPLIERS } from '../utils/mlEngine';
import {
  BarChart3,
  Globe,
  TrendingUp,
  DollarSign,
  Building,
  ArrowUpRight,
  Flame,
  Search,
  Calculator
} from 'lucide-react';

export const MarketAnalytics: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState('United States (SF / Bay Area)');
  const [baseUSD, setBaseUSD] = useState(140000);

  const locationsList = Object.keys(LOCATION_MULTIPLIERS);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 text-white border border-white/5 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <BarChart3 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Real-Time Global Market Benchmark Index</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Market Analytics & <span className="text-cyan-400">High-Paying Skill Trends</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Explore fastest-growing tech skills, compensation premiums, cost of living index adjustments, and net tax estimations across top technology hubs.
          </p>
        </div>
      </div>

      {/* High Paying Skills Grid */}
      <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-white/5">
          <div>
            <h3 className="font-bold text-xl text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-400" /> Highest Paying Tech Skills (2026 Index)
            </h3>
            <p className="text-xs text-slate-400">
              Average global compensation premiums for specialized skill requirements.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TOP_MARKET_SKILLS.map(skill => (
            <div
              key={skill.name}
              className="p-5 rounded-2xl border border-white/10 bg-slate-900/40 hover:border-cyan-500/30 hover:shadow-lg transition-all space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {skill.category}
                </span>
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-0.5">
                  <ArrowUpRight className="w-3 h-3" /> +{skill.demandGrowthPercent}% YoY
                </span>
              </div>

              <div>
                <h4 className="font-extrabold text-base text-white">
                  {skill.name}
                </h4>
                <div className="text-2xl font-black text-cyan-400 my-1">
                  ${skill.averageSalaryUSD.toLocaleString()}
                </div>
              </div>

              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-cyan-400 h-full rounded-full" style={{ width: `${skill.popularityScore}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Global Location & Tax Comparison Calculator */}
      <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-white/5">
          <div>
            <h3 className="font-bold text-xl text-white flex items-center gap-2">
              <Globe className="w-5 h-5 text-cyan-400" /> Global Location & Cost of Living Comparison
            </h3>
            <p className="text-xs text-slate-400">
              Calculate purchasing power parity and net take-home salary across international Tech Hubs.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Benchmark Base Salary (USD)
            </label>
            <input
              type="number"
              value={baseUSD}
              onChange={e => setBaseUSD(Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900/60 text-white text-sm font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Select Target Location
            </label>
            <select
              value={selectedCountry}
              onChange={e => setSelectedCountry(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900/60 text-white text-sm font-bold"
            >
              {locationsList.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Comparison Result Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {(() => {
            const info = LOCATION_MULTIPLIERS[selectedCountry] || LOCATION_MULTIPLIERS['United States (National Avg)'];
            const localRaw = baseUSD * info.multiplier;
            const convertedLocal = localRaw / info.rateToUSD;
            const estTax = convertedLocal * info.taxRate;
            const netTakeHomeLocal = convertedLocal - estTax;
            const netTakeHomeUSD = netTakeHomeLocal * info.rateToUSD;

            return (
              <>
                <div className="p-5 rounded-2xl bg-slate-900/40 border border-white/10">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Gross Salary Target</span>
                  <div className="text-2xl font-black text-white my-1">
                    {info.currency} {Math.round(convertedLocal).toLocaleString()}
                  </div>
                  <span className="text-xs text-cyan-400 font-semibold">${Math.round(localRaw).toLocaleString()} USD Equivalent</span>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900/40 border border-white/10">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Estimated Tax Rate</span>
                  <div className="text-2xl font-black text-amber-400 my-1">
                    {Math.round(info.taxRate * 100)}%
                  </div>
                  <span className="text-xs text-slate-400">Est. Tax: {info.currency} {Math.round(estTax).toLocaleString()}</span>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900/40 border border-white/10">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Net Annual Take-Home</span>
                  <div className="text-2xl font-black text-emerald-400 my-1">
                    {info.currency} {Math.round(netTakeHomeLocal).toLocaleString()}
                  </div>
                  <span className="text-xs text-emerald-400 font-semibold">${Math.round(netTakeHomeUSD).toLocaleString()} USD Net</span>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900/40 border border-white/10">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Cost of Living Index</span>
                  <div className="text-2xl font-black text-indigo-400 my-1">
                    {info.colIndex} <span className="text-xs text-slate-400 font-normal">(Base NYC = 140)</span>
                  </div>
                  <span className="text-xs text-slate-400">Purchasing power adjusted</span>
                </div>
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );
};
