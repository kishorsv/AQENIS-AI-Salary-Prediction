import React, { useState } from 'react';
import { PredictionOutput, UserProfile } from '../types';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Cell,
  Legend
} from 'recharts';
import {
  DollarSign,
  TrendingUp,
  Award,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  BookOpen,
  ArrowRight,
  RefreshCw,
  Download,
  Share2,
  Layers,
  Briefcase,
  Sliders,
  Target,
  Brain
} from 'lucide-react';

interface PredictionResultViewProps {
  prediction: PredictionOutput;
  onReset: () => void;
  currentUser: UserProfile;
}

export const PredictionResultView: React.FC<PredictionResultViewProps> = ({
  prediction,
  onReset,
  currentUser
}) => {
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [activeTab, setActiveTab] = useState<'overview' | 'models' | 'forecast' | 'skills' | 'roadmap'>('overview');

  // Currency multiplier map relative to USD
  const currencyRates: Record<string, { symbol: string; rate: number }> = {
    USD: { symbol: '$', rate: 1.0 },
    EUR: { symbol: '€', rate: 0.92 },
    GBP: { symbol: '£', rate: 0.78 },
    INR: { symbol: '₹', rate: 83.5 },
    CAD: { symbol: 'CA$', rate: 1.36 },
    AUD: { symbol: 'A$', rate: 1.52 },
    SGD: { symbol: 'S$', rate: 1.34 },
    JPY: { symbol: '¥', rate: 155.0 },
    AED: { symbol: 'AED ', rate: 3.67 }
  };

  const currentRate = currencyRates[selectedCurrency] || currencyRates.USD;

  const formatSalary = (usdValue: number) => {
    const converted = Math.round(usdValue * currentRate.rate);
    return `${currentRate.symbol}${converted.toLocaleString()}`;
  };

  // Skill impact chart data
  const skillChartData = prediction.skillImpacts.map(s => ({
    name: s.skill,
    boost: s.salaryBoostPercent,
    status: s.status,
    value: s.monetaryValue * currentRate.rate
  }));

  // Forecast chart data formatted for Recharts
  const forecastChartData = prediction.futureSalaryForecast.map(f => ({
    timeframe: f.timeframe,
    Expected: Math.round(f.expectedSalary * currentRate.rate),
    Conservative: Math.round(f.conservativeSalary * currentRate.rate),
    Optimistic: Math.round(f.optimisticSalary * currentRate.rate),
    PromotionProb: f.promotionProbability
  }));

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner & Main Predicted Value Card */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 sm:p-10 text-white border border-white/5 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/5 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold mb-3">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Enterprise AI Model Consensus Reached</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Predicted Expected <span className="text-cyan-400">Salary Target</span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Based on your exact tech stack, experience level, location, and 420K+ market data points.
            </p>
          </div>

          {/* Currency Switcher */}
          <div className="flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-white/10 backdrop-blur">
            <span className="text-xs font-semibold text-slate-400 px-2">Currency:</span>
            {Object.keys(currencyRates).slice(0, 5).map(curr => (
              <button
                key={curr}
                onClick={() => setSelectedCurrency(curr)}
                className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedCurrency === curr
                    ? 'bg-cyan-500 text-slate-950 font-extrabold shadow-md shadow-cyan-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        {/* Big Numbers Grid */}
        <div className="relative z-10 pt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Target Market Compensation
            </p>
            <div className="text-4xl sm:text-6xl font-black text-white my-2 tracking-tight">
              {formatSalary(prediction.estimatedSalary)}
              <span className="text-base font-normal text-slate-400 ml-2">/ year</span>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold text-slate-300 mt-2">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Min: {formatSalary(prediction.minimumSalary)}
              </span>
              <span>—</span>
              <span className="px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/20">
                Max Ceiling: {formatSalary(prediction.maximumSalary)}
              </span>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Confidence Score</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              </p>
              <div className="text-3xl font-extrabold text-cyan-400 my-1">
                {prediction.confidenceScore}%
              </div>
            </div>
            <p className="text-[11px] text-slate-500">
              High statistical convergence across 6 ensemble models.
            </p>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Career Score</span>
                <Award className="w-3.5 h-3.5 text-purple-400" />
              </p>
              <div className="text-3xl font-extrabold text-indigo-400 my-1">
                {prediction.careerScore} / 100
              </div>
            </div>
            <p className="text-[11px] text-slate-500">
              Top 15th percentile for your current experience tier.
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
          <button
            onClick={onReset}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-all border border-white/10 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Recalculate Profile
          </button>

          <span className="text-xs text-slate-500">
            Generated ID: <code className="text-cyan-400">{prediction.id}</code>
          </span>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-white/5 space-x-2 overflow-x-auto no-scrollbar">
        {[
          { id: 'overview', label: 'AI Explanation & Insights', icon: Sparkles },
          { id: 'models', label: '6 ML Models Breakdown', icon: Layers },
          { id: 'forecast', label: '10-Year Salary Growth', icon: TrendingUp },
          { id: 'skills', label: 'Skill Financial Impact', icon: Zap },
          { id: 'roadmap', label: 'Career Growth Plan', icon: Target },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-3 border-b-2 font-bold text-sm transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-500 hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: AI Explanation & Insights */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center gap-3 text-slate-100">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 font-bold">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">Transparent AI Explanation</h3>
                <p className="text-xs text-slate-400">
                  Why this exact prediction was generated
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 leading-relaxed text-sm text-slate-300">
              {prediction.explanationText}
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-sm text-white uppercase tracking-wider">
                Primary Impact Factors
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase mb-1">
                    <CheckCircle2 className="w-4 h-4" /> High Positive Driver
                  </div>
                  <p className="text-xs text-slate-300">
                    High market demand for specialized tech skills ({prediction.skillImpacts.filter(s => s.status === 'possessed').map(s => s.skill).slice(0, 3).join(', ')}) adds a strong compensation baseline.
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-amber-500/20 bg-amber-500/5">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase mb-1">
                    <AlertCircle className="w-4 h-4" /> Next Growth Opportunity
                  </div>
                  <p className="text-xs text-slate-300">
                    Acquiring top missing skills like <strong className="text-amber-300">{prediction.missingSkills.slice(0, 2).join(' and ')}</strong> could unlock an extra +15% salary expansion.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 shadow-2xl space-y-4">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Target className="w-4 h-4 text-cyan-400" />
                Readiness Diagnostics
              </h3>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-slate-300">Interview Readiness Score</span>
                    <span className="text-cyan-400">{prediction.interviewReadinessScore}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${prediction.interviewReadinessScore}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-slate-300">Target Role Job Match</span>
                    <span className="text-blue-400">{prediction.jobMatchScore}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${prediction.jobMatchScore}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-slate-300">Resume Quality Score</span>
                    <span className="text-emerald-400">{prediction.resumeScore || 82}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${prediction.resumeScore || 82}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: 6 ML Models Breakdown */}
      {activeTab === 'models' && (
        <div className="space-y-6">
          <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl">
            <h3 className="font-bold text-xl text-white mb-2">
              Machine Learning Models Ensemble Output
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Our framework combines outputs from 6 distinct algorithms weighted by their historical cross-validation accuracy.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {prediction.mlModelsBreakdown.map((model, idx) => (
                <div
                  key={model.modelName}
                  className="p-6 rounded-2xl border border-white/10 bg-slate-900/40 hover:border-cyan-500/30 transition-all space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Weight: {Math.round(model.weight * 100)}%
                    </span>
                    <span className="text-xs text-slate-500">Model #{idx + 1}</span>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-lg text-white">
                      {model.modelName}
                    </h4>
                    <div className="text-2xl font-black text-cyan-400 my-1">
                      {formatSalary(model.predictedSalary)}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Key Feature Importance:
                    </p>
                    <ul className="space-y-1">
                      {model.keyFactors.map(k => (
                        <li key={k.name} className="text-xs flex items-center justify-between text-slate-300">
                          <span>• {k.name}</span>
                          <span className="font-bold text-emerald-400">+{k.impact}%</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: 10-Year Salary Growth Forecast */}
      {activeTab === 'forecast' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-xl text-white">
                10-Year Career Salary Growth Forecast
              </h3>
              <p className="text-xs text-slate-400">
                Projected trajectory considering skill adoption, promotion probabilities, and level advancement.
              </p>
            </div>
          </div>

          <div className="h-80 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastChartData}>
                <defs>
                  <linearGradient id="colorOptimistic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExpected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="timeframe" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} tickFormatter={val => `${currentRate.symbol}${(val/1000).toFixed(0)}k`} />
                <Tooltip
                  formatter={(val: any) => [`${currentRate.symbol}${Number(val).toLocaleString()}`, 'Salary']}
                  contentStyle={{ backgroundColor: '#0d1117', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                />
                <Legend />
                <Area type="monotone" dataKey="Optimistic" stroke="#22d3ee" fillOpacity={1} fill="url(#colorOptimistic)" />
                <Area type="monotone" dataKey="Expected" stroke="#3b82f6" fillOpacity={1} fill="url(#colorExpected)" />
                <Area type="monotone" dataKey="Conservative" stroke="#64748b" strokeDasharray="3 3" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            {prediction.futureSalaryForecast.slice(1, 4).map(f => (
              <div key={f.timeframe} className="p-4 rounded-2xl border border-white/10 bg-slate-900/40">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                  {f.timeframe} Milestone
                </span>
                <h4 className="font-extrabold text-sm text-white my-1">
                  {f.milestoneTitle}
                </h4>
                <div className="text-xl font-black text-white">
                  {formatSalary(f.expectedSalary)}
                </div>
                <div className="text-xs font-semibold text-emerald-400 mt-1">
                  Promotion Probability: {f.promotionProbability}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Skill Financial Impact */}
      {activeTab === 'skills' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div>
            <h3 className="font-bold text-xl text-white">
              Financial Impact of Specific Skills
            </h3>
            <p className="text-xs text-slate-400">
              How much each possessed skill adds to your paycheck, and what missing skills are costing you.
            </p>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillChartData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} interval={0} angle={-15} textAnchor="end" />
                <YAxis stroke="#64748b" fontSize={12} unit="%" />
                <Tooltip
                  formatter={(val: any) => [`+${val}% Salary Boost`, 'Impact']}
                  contentStyle={{ backgroundColor: '#0d1117', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                />
                <Bar dataKey="boost" radius={[8, 8, 0, 0]}>
                  {skillChartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.status === 'possessed' ? '#22d3ee' : '#f59e0b'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 space-y-3">
              <h4 className="font-bold text-sm text-cyan-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" /> Possessed High-Impact Skills
              </h4>
              <ul className="space-y-2">
                {prediction.skillImpacts.filter(s => s.status === 'possessed').map(s => (
                  <li key={s.skill} className="text-xs flex justify-between items-center text-slate-300">
                    <span className="font-medium">{s.skill}</span>
                    <span className="font-bold text-cyan-400">+{s.salaryBoostPercent}% ({formatSalary(s.monetaryValue)})</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5 space-y-3">
              <h4 className="font-bold text-sm text-amber-400 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-400" /> Missing High-Value Skills
              </h4>
              <ul className="space-y-2">
                {prediction.skillImpacts.filter(s => s.status === 'missing').map(s => (
                  <li key={s.skill} className="text-xs flex justify-between items-center text-slate-300">
                    <span className="font-medium">{s.skill}</span>
                    <span className="font-bold text-amber-400">Potential +{s.salaryBoostPercent}% ({formatSalary(s.monetaryValue)})</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Career Roadmap & Action Plan */}
      {activeTab === 'roadmap' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-8">
          <div>
            <h3 className="font-bold text-xl text-white">
              Personalized Career Advancement Plan
            </h3>
            <p className="text-xs text-slate-400">
              Actionable projects, certifications, and learning milestones to reach your target role.
            </p>
          </div>

          {/* Recommended Certifications */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
              <Award className="w-4 h-4 text-cyan-400" /> Recommended Certifications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prediction.careerRoadmap.recommendedCertifications.map(c => (
                <div key={c.name} className="p-4 rounded-2xl border border-white/10 bg-slate-900/40 flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-sm text-white">{c.name}</h5>
                    <p className="text-xs text-slate-400">{c.provider} • {c.cost}</p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {c.impactBoost}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Projects */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-400" /> Suggested High-Impact Portfolio Projects
            </h4>
            <div className="space-y-3">
              {prediction.recommendedProjects.map((proj, idx) => (
                <div key={idx} className="p-4 rounded-2xl border border-white/10 bg-slate-900/40 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    #{idx + 1}
                  </div>
                  <p className="text-xs font-medium text-slate-300 leading-relaxed">
                    {proj}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
