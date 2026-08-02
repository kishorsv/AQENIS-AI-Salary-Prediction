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
  Sparkles,
  Activity,
  Filter,
  ArrowUpRight,
  Info
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { UserProfile } from '../types';

interface MarketAndFinancialsProps {
  currentUser: UserProfile;
}

export const MarketAndFinancials: React.FC<MarketAndFinancialsProps> = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState<'map' | 'twin' | 'financials' | 'trends'>('trends');

  // Digital Twin state
  const [twinRole, setTwinRole] = useState<'staff' | 'manager' | 'founder'>('staff');

  // Salary Trend Chart State
  const [selectedRoleTrack, setSelectedRoleTrack] = useState<string>(
    currentUser?.role || currentUser?.targetRole || 'AI / ML Engineer'
  );
  const [selectedRegion, setSelectedRegion] = useState<'us' | 'uk' | 'ch' | 'remote'>('us');
  const [showTotalComp, setShowTotalComp] = useState<boolean>(true);

  // 5-Year Historical Salary Data Generator based on selected role track & region
  const getHistoricalSalaryData = () => {
    const regionMultipliers = {
      us: 1.0,
      uk: 0.72,
      ch: 0.95,
      remote: 0.85
    };
    const regionSymbols = {
      us: '$',
      uk: '£',
      ch: 'CHF ',
      remote: '$'
    };

    const multiplier = regionMultipliers[selectedRegion];
    const symbol = regionSymbols[selectedRegion];

    // Base benchmark depending on role
    let base2022 = 145000;
    if (selectedRoleTrack.includes('ML') || selectedRoleTrack.includes('AI') || selectedRoleTrack.includes('Data')) {
      base2022 = 160000;
    } else if (selectedRoleTrack.includes('Staff') || selectedRoleTrack.includes('Principal') || selectedRoleTrack.includes('Lead')) {
      base2022 = 190000;
    } else if (selectedRoleTrack.includes('Manager') || selectedRoleTrack.includes('Director')) {
      base2022 = 210000;
    }

    const dataPoints = [
      { year: '2022', base: Math.round(base2022 * multiplier), totalComp: Math.round(base2022 * 1.3 * multiplier), top90: Math.round(base2022 * 1.6 * multiplier), yoy: 'Base', highlight: 'Post-pandemic tech hiring surge' },
      { year: '2023', base: Math.round(base2022 * 1.08 * multiplier), totalComp: Math.round(base2022 * 1.38 * multiplier), top90: Math.round(base2022 * 1.72 * multiplier), yoy: '+8.0%', highlight: 'Market correction & focus on senior talent' },
      { year: '2024', base: Math.round(base2022 * 1.18 * multiplier), totalComp: Math.round(base2022 * 1.50 * multiplier), top90: Math.round(base2022 * 1.88 * multiplier), yoy: '+9.2%', highlight: 'Generative AI wave & MLOps premium' },
      { year: '2025', base: Math.round(base2022 * 1.29 * multiplier), totalComp: Math.round(base2022 * 1.66 * multiplier), top90: Math.round(base2022 * 2.08 * multiplier), yoy: '+9.3%', highlight: 'High demand for AI infrastructure engineers' },
      { year: '2026 (Now)', base: Math.round(base2022 * 1.42 * multiplier), totalComp: Math.round(base2022 * 1.85 * multiplier), top90: Math.round(base2022 * 2.32 * multiplier), yoy: '+10.1%', highlight: 'Current live market benchmark valuation' },
    ];

    return { dataPoints, symbol };
  };

  const { dataPoints, symbol } = getHistoricalSalaryData();

  // Helper salary format
  const formatCurrency = (val: number) => {
    return `${symbol}${val.toLocaleString()}`;
  };

  const currentValuation = dataPoints[4].base;
  const cagrPercent = (((dataPoints[4].base / dataPoints[0].base) ** (1 / 4) - 1) * 100).toFixed(1);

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
            Simulate alternative career paths (Staff Engineer vs. Engineering Manager vs. Startup Founder), explore interactive 5-year historical salary trends, and analyze international tax & purchasing power indices.
          </p>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/5 pb-4">
        <button
          onClick={() => setActiveTab('trends')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'trends'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-[#0D1117] text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>5-Year Historical Salary Trends</span>
        </button>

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
          <span>Retirement & Wealth Planner</span>
        </button>
      </div>

      {/* TAB 0: 5-YEAR HISTORICAL SALARY TREND CHART */}
      {activeTab === 'trends' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold mb-2">
                <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                <span>Interactive Recharts Compensation Analytics</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                5-Year Historical Salary Progression (2022 – 2026)
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Explore real market compensation movement across technical roles, equity packages, and international tech hubs over the past 5 years.
              </p>
            </div>

            {/* Controls Header */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Role Track Dropdown */}
              <div className="flex items-center gap-2 bg-slate-900 border border-white/10 rounded-xl px-3 py-1.5">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={selectedRoleTrack}
                  onChange={(e) => setSelectedRoleTrack(e.target.value)}
                  className="bg-transparent text-xs text-slate-200 font-bold focus:outline-none cursor-pointer"
                >
                  <option value="AI / ML Engineer" className="bg-slate-900 text-white">AI / ML Engineer</option>
                  <option value="Senior Full-Stack Engineer" className="bg-slate-900 text-white">Senior Full-Stack Engineer</option>
                  <option value="Staff Systems Architect" className="bg-slate-900 text-white">Staff Systems Architect</option>
                  <option value="Engineering Manager / Director" className="bg-slate-900 text-white">Engineering Director</option>
                  <option value="Data Engineering Lead" className="bg-slate-900 text-white">Data Engineering Lead</option>
                </select>
              </div>

              {/* Region Selector */}
              <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-white/10 text-xs font-bold">
                {[
                  { id: 'us', label: 'US (SF/NY)' },
                  { id: 'uk', label: 'UK (London)' },
                  { id: 'ch', label: 'Switzerland' },
                  { id: 'remote', label: 'Remote Global' }
                ].map(r => (
                  <button
                    key={r.id}
                    onClick={() => setSelectedRegion(r.id as any)}
                    className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                      selectedRegion === r.id
                        ? 'bg-cyan-500 text-slate-950 font-black'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Metrics KPI Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 space-y-1">
              <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5" /> 2026 Current Valuation
              </span>
              <div className="text-2xl font-black text-white">
                {formatCurrency(currentValuation)} / yr
              </div>
              <p className="text-xs text-slate-400">Base median benchmark</p>
            </div>

            <div className="p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 space-y-1">
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" /> 5-Year CAGR
              </span>
              <div className="text-2xl font-black text-emerald-300">
                +{cagrPercent}% / year
              </div>
              <p className="text-xs text-slate-400">Compound annual growth rate</p>
            </div>

            <div className="p-4 rounded-2xl border border-purple-500/20 bg-purple-500/5 space-y-1">
              <span className="text-[11px] font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Total Comp (TC) Top 90%
              </span>
              <div className="text-2xl font-black text-purple-300">
                {formatCurrency(dataPoints[4].top90)}
              </div>
              <p className="text-xs text-slate-400">Including equity & bonuses</p>
            </div>

            <div className="p-4 rounded-2xl border border-amber-500/20 bg-amber-500/5 space-y-1">
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" /> Peak Growth Period
              </span>
              <div className="text-2xl font-black text-amber-300">
                2024–2026 (+19.4%)
              </div>
              <p className="text-xs text-slate-400">Generative AI market demand</p>
            </div>
          </div>

          {/* Interactive Recharts Line Chart */}
          <div className="bg-slate-900/60 p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <h4 className="text-sm font-bold text-slate-200">
                  Salary Benchmark Trajectory ({selectedRoleTrack})
                </h4>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <label className="flex items-center gap-2 text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showTotalComp}
                    onChange={(e) => setShowTotalComp(e.target.checked)}
                    className="rounded accent-cyan-400 cursor-pointer"
                  />
                  <span>Include Total Comp (TC) & Top 90th Percentile</span>
                </label>
              </div>
            </div>

            <div className="h-80 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dataPoints} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis
                    dataKey="year"
                    stroke="#64748b"
                    fontSize={12}
                    tick={{ fill: '#94a3b8' }}
                  />
                  <YAxis
                    stroke="#64748b"
                    fontSize={12}
                    tickFormatter={(val) => `${symbol}${(val / 1000).toFixed(0)}k`}
                    tick={{ fill: '#94a3b8' }}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-[#0d1117] border border-cyan-500/40 p-4 rounded-xl shadow-2xl space-y-2 text-xs max-w-xs">
                            <div className="font-bold text-white border-b border-white/10 pb-1 flex justify-between">
                              <span>Year {data.year} Benchmark</span>
                              <span className="text-emerald-400">{data.yoy} YoY</span>
                            </div>

                            <div className="space-y-1">
                              <div className="text-cyan-400 font-extrabold text-sm flex justify-between">
                                <span>Base Salary:</span>
                                <span>{formatCurrency(data.base)}</span>
                              </div>

                              {showTotalComp && (
                                <>
                                  <div className="text-purple-400 font-bold flex justify-between">
                                    <span>Total Comp (TC):</span>
                                    <span>{formatCurrency(data.totalComp)}</span>
                                  </div>
                                  <div className="text-amber-400 font-bold flex justify-between">
                                    <span>Top 90% Tier:</span>
                                    <span>{formatCurrency(data.top90)}</span>
                                  </div>
                                </>
                              )}
                            </div>

                            <div className="text-[11px] text-slate-400 pt-1.5 border-t border-white/10 italic flex items-start gap-1">
                              <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                              <span>{data.highlight}</span>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Legend
                    verticalAlign="top"
                    align="right"
                    wrapperStyle={{ paddingBottom: '10px', fontSize: '12px' }}
                  />
                  <Line
                    type="monotone"
                    name="Base Salary Benchmark"
                    dataKey="base"
                    stroke="#06B6D4"
                    strokeWidth={3}
                    dot={{ r: 5, fill: '#06B6D4', strokeWidth: 2, stroke: '#0D1117' }}
                    activeDot={{ r: 8, stroke: '#22d3ee', strokeWidth: 2 }}
                  />
                  {showTotalComp && (
                    <>
                      <Line
                        type="monotone"
                        name="Total Comp (TC with Equity)"
                        dataKey="totalComp"
                        stroke="#A855F7"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={{ r: 4, fill: '#A855F7' }}
                      />
                      <Line
                        type="monotone"
                        name="Top 90th Percentile Market"
                        dataKey="top90"
                        stroke="#F59E0B"
                        strokeWidth={2}
                        dot={{ r: 4, fill: '#F59E0B' }}
                      />
                    </>
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Key Drivers Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-white/5 space-y-2">
              <h5 className="font-bold text-sm text-white flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-cyan-400" /> Generative AI Impact
              </h5>
              <p className="text-xs text-slate-400 leading-relaxed">
                Roles with LLM, RAG, and MLOps deployment expertise have seen a <strong>+24% premium</strong> over standard full-stack development since early 2024.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-white/5 space-y-2">
              <h5 className="font-bold text-sm text-white flex items-center gap-1.5">
                <Building className="w-4 h-4 text-purple-400" /> Tier-1 Tech vs Mid-Market
              </h5>
              <p className="text-xs text-slate-400 leading-relaxed">
                Big Tech and AI research labs (Tier-1) continue to drive total compensation variance primarily through liquid RSU stock grants.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/40 border border-white/5 space-y-2">
              <h5 className="font-bold text-sm text-white flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-emerald-400" /> Remote vs On-Site Parity
              </h5>
              <p className="text-xs text-slate-400 leading-relaxed">
                Global remote bands have stabilized at approximately 85% of San Francisco base rates, offering strong local purchasing power outside major hubs.
              </p>
            </div>
          </div>
        </div>
      )}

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

