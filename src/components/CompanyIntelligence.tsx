import React, { useState } from 'react';
import {
  Building2,
  TrendingUp,
  Search,
  ShieldCheck,
  AlertTriangle,
  Award,
  Users,
  Code2,
  Briefcase,
  Star,
  DollarSign,
  Layers,
  Sparkles
} from 'lucide-react';

interface CompanyData {
  name: string;
  ticker: string;
  headquarters: string;
  employeeCount: string;
  financialHealthScore: number; // 0-100
  employeeSatisfaction: number; // 0-5
  hiringTrendYoY: number; // %
  interviewDifficulty: number; // 1-5
  promotionRatePercent: number; // %
  layoffRiskIndex: 'Low' | 'Moderate' | 'High';
  cultureKeywords: string[];
  primaryTechStack: string[];
  averageSeniorSalaryUSD: number;
}

const TOP_TECH_COMPANIES: CompanyData[] = [
  {
    name: 'Google',
    ticker: 'GOOGL',
    headquarters: 'Mountain View, CA',
    employeeCount: '180,000+',
    financialHealthScore: 98,
    employeeSatisfaction: 4.5,
    hiringTrendYoY: 12,
    interviewDifficulty: 4.6,
    promotionRatePercent: 18,
    layoffRiskIndex: 'Low',
    cultureKeywords: ['Engineering Excellence', 'Generous Perks', 'High Technical Autonomy', 'Structured Levels'],
    primaryTechStack: ['C++', 'Java', 'Python', 'Go', 'Kubernetes', 'TensorFlow', 'Borg'],
    averageSeniorSalaryUSD: 245000
  },
  {
    name: 'OpenAI',
    ticker: 'PRIVATE',
    headquarters: 'San Francisco, CA',
    employeeCount: '1,500+',
    financialHealthScore: 95,
    employeeSatisfaction: 4.8,
    hiringTrendYoY: 85,
    interviewDifficulty: 4.9,
    promotionRatePercent: 32,
    layoffRiskIndex: 'Low',
    cultureKeywords: ['Fast Paced', 'Cutting-Edge AI Research', 'Uncapped Equity Upside', 'Mission Driven'],
    primaryTechStack: ['Python', 'PyTorch', 'Rust', 'Kubernetes', 'Azure Cloud', 'Triton'],
    averageSeniorSalaryUSD: 310000
  },
  {
    name: 'Stripe',
    ticker: 'PRIVATE',
    headquarters: 'South San Francisco, CA',
    employeeCount: '8,000+',
    financialHealthScore: 92,
    employeeSatisfaction: 4.4,
    hiringTrendYoY: 24,
    interviewDifficulty: 4.5,
    promotionRatePercent: 22,
    layoffRiskIndex: 'Low',
    cultureKeywords: ['Writing Culture', 'Meticulous Code Quality', 'User First', 'High Velocity'],
    primaryTechStack: ['Ruby', 'Sorbet', 'Go', 'TypeScript', 'React', 'AWS', 'PostgreSQL'],
    averageSeniorSalaryUSD: 235000
  },
  {
    name: 'Microsoft',
    ticker: 'MSFT',
    headquarters: 'Redmond, WA',
    employeeCount: '220,000+',
    financialHealthScore: 96,
    employeeSatisfaction: 4.3,
    hiringTrendYoY: 15,
    interviewDifficulty: 4.1,
    promotionRatePercent: 16,
    layoffRiskIndex: 'Low',
    cultureKeywords: ['Growth Mindset', 'Work-Life Balance', 'Enterprise Scale', 'Hybrid Flexibility'],
    primaryTechStack: ['C#', '.NET Core', 'TypeScript', 'Azure', 'Python', 'React'],
    averageSeniorSalaryUSD: 215000
  },
  {
    name: 'Meta',
    ticker: 'META',
    headquarters: 'Menlo Park, CA',
    employeeCount: '68,000+',
    financialHealthScore: 94,
    employeeSatisfaction: 4.2,
    hiringTrendYoY: 18,
    interviewDifficulty: 4.7,
    promotionRatePercent: 25,
    layoffRiskIndex: 'Moderate',
    cultureKeywords: ['Move Fast', 'Impact Driven', 'Top Compensation Packages', 'Open Source Leaders'],
    primaryTechStack: ['Hack/PHP', 'Python', 'C++', 'React', 'PyTorch', 'RocksDB'],
    averageSeniorSalaryUSD: 260000
  },
  {
    name: 'Databricks',
    ticker: 'PRIVATE',
    headquarters: 'San Francisco, CA',
    employeeCount: '7,000+',
    financialHealthScore: 91,
    employeeSatisfaction: 4.6,
    hiringTrendYoY: 42,
    interviewDifficulty: 4.6,
    promotionRatePercent: 28,
    layoffRiskIndex: 'Low',
    cultureKeywords: ['Data Superpower', 'High Execution Bar', 'Pre-IPO Growth', 'Technical Depth'],
    primaryTechStack: ['Scala', 'Java', 'Python', 'C++', 'Spark', 'Delta Lake', 'AWS/GCP'],
    averageSeniorSalaryUSD: 250000
  }
];

export const CompanyIntelligence: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<CompanyData>(TOP_TECH_COMPANIES[0]);

  const filteredCompanies = TOP_TECH_COMPANIES.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.headquarters.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 text-white border border-white/5 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <Building2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Company Intelligence Index</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Company Financial Health & <span className="text-cyan-400">Culture Metrics</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Audit employer stability, employee satisfaction ratings, 12-month hiring velocity, promotion frequencies, and primary tech stacks across leading tech enterprises.
          </p>
        </div>
      </div>

      {/* Search Bar & Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Company List Sidebar */}
        <div className="lg:col-span-4 bg-[#0D1117] rounded-3xl border border-white/5 p-6 shadow-2xl space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search companies or hubs..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-white text-xs focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />
          </div>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {filteredCompanies.map(c => {
              const isSelected = selectedCompany.name === c.name;
              return (
                <div
                  key={c.name}
                  onClick={() => setSelectedCompany(c)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-cyan-500/10 border-cyan-500/30 text-white'
                      : 'bg-slate-900/40 border-white/5 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm">{c.name}</span>
                      <span className="text-[10px] text-slate-400 font-mono">({c.ticker})</span>
                    </div>
                    <p className="text-[10px] text-slate-400">{c.headquarters}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-black text-cyan-400">${Math.round(c.averageSeniorSalaryUSD / 1000)}k</div>
                    <span className="text-[10px] text-emerald-400 font-bold">{c.employeeSatisfaction} ★</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Company Deep Dive Panel */}
        <div className="lg:col-span-8 bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/5">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="font-black text-2xl text-white">{selectedCompany.name}</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold">
                  {selectedCompany.ticker}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                HQ: <strong className="text-white">{selectedCompany.headquarters}</strong> • Workforce: <strong className="text-white">{selectedCompany.employeeCount}</strong>
              </p>
            </div>

            <div className="text-left sm:text-right bg-slate-900/60 p-4 rounded-2xl border border-white/10">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Avg. Senior Compensation</span>
              <div className="text-2xl font-black text-cyan-400">
                ${selectedCompany.averageSeniorSalaryUSD.toLocaleString()} USD
              </div>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Financial Health</span>
              <div className="text-2xl font-black text-emerald-400 my-1">
                {selectedCompany.financialHealthScore}/100
              </div>
              <span className="text-[10px] text-slate-400">Fiscal Stability</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Employee Score</span>
              <div className="text-2xl font-black text-amber-400 my-1 flex items-center gap-1">
                {selectedCompany.employeeSatisfaction} <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              </div>
              <span className="text-[10px] text-slate-400">Glassdoor Index</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Hiring YoY</span>
              <div className="text-2xl font-black text-cyan-400 my-1">
                +{selectedCompany.hiringTrendYoY}%
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">Growing Team</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Interview Bar</span>
              <div className="text-2xl font-black text-indigo-400 my-1">
                {selectedCompany.interviewDifficulty}/5.0
              </div>
              <span className="text-[10px] text-slate-400">High Rigor</span>
            </div>
          </div>

          {/* Tech Stack Breakdown */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase text-slate-400 flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-cyan-400" /> Core Engineering Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {selectedCompany.primaryTechStack.map(tech => (
                <span key={tech} className="px-3 py-1.5 rounded-xl bg-slate-900 text-slate-200 text-xs font-semibold border border-white/10">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Culture Insights */}
          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase text-slate-400 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" /> Corporate Culture & Work Environment
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedCompany.cultureKeywords.map(kw => (
                <div key={kw} className="p-3 rounded-xl bg-slate-900/40 border border-white/5 text-xs text-slate-300 font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                  <span>{kw}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
