import React, { useState } from 'react';
import { GithubAnalysisResult } from '../types';
import {
  Github,
  Star,
  GitFork,
  Code2,
  Sparkles,
  CheckCircle2,
  BookOpen,
  Award,
  Search,
  Activity
} from 'lucide-react';

export const GithubAnalyzer: React.FC = () => {
  const [username, setUsername] = useState('octocat');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<GithubAnalysisResult | null>({
    developerScore: 88,
    repoCount: 28,
    totalStars: 184,
    totalForks: 42,
    commitActivityScore: 92,
    readmeQualityScore: 86,
    projectDiversityScore: 82,
    openSourceContributionsScore: 78,
    primaryLanguages: [
      { name: 'TypeScript', percentage: 48, color: '#3178c6' },
      { name: 'Python', percentage: 32, color: '#3572A5' },
      { name: 'Go', percentage: 12, color: '#00ADD8' },
      { name: 'HTML/CSS', percentage: 8, color: '#e34c26' }
    ],
    contributionGraphData: [],
    insights: [
      'High commit consistency over the past 12 months with frequent pull request activity',
      'Strong repository documentation with detailed README markdown files and architecture diagrams',
      'Active contributor to open-source software libraries with verified code reviews'
    ],
    recommendedProjects: [
      'Contribute to AI agent framework repositories to boost developer authority score',
      'Add live deployment links and Docker compose configurations to top 3 pinned repositories',
      'Implement automated GitHub Actions CI/CD workflows for public npm packages'
    ]
  });

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/analyze-github', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ githubUsername: username })
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error('Error analyzing GitHub:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 text-white border border-white/5 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <Github className="w-3.5 h-3.5" />
            <span>Developer Portfolio & Code Analyzer</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            GitHub Profile & <span className="text-cyan-400">Code Quality Engine</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Evaluate commit frequency, repository star impact, code diversity, README documentation depth, and open-source contributions.
          </p>

          <form onSubmit={handleSearch} className="pt-2 flex items-center gap-3 max-w-md">
            <div className="relative flex-1">
              <Github className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Enter GitHub username (e.g. torvalds)"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-slate-900/80 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <button
              type="submit"
              disabled={isAnalyzing}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              {isAnalyzing ? <Activity className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              <span>Analyze</span>
            </button>
          </form>
        </div>
      </div>

      {/* Results Dashboard */}
      {result && (
        <div className="space-y-8">
          {/* Top Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 shadow-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Developer Score</span>
              <div className="text-4xl font-extrabold text-cyan-400 my-1">{result.developerScore} / 100</div>
              <p className="text-[11px] text-slate-500">Top 12th percentile of active devs</p>
            </div>

            <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 shadow-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Public Repositories</span>
              <div className="text-4xl font-extrabold text-white my-1">{result.repoCount}</div>
              <p className="text-[11px] text-slate-500">With {result.totalStars} stars & {result.totalForks} forks</p>
            </div>

            <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 shadow-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Commit Consistency</span>
              <div className="text-4xl font-extrabold text-emerald-400 my-1">{result.commitActivityScore}%</div>
              <p className="text-[11px] text-slate-500">Active commit streaks recorded</p>
            </div>

            <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 shadow-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">README Quality</span>
              <div className="text-4xl font-extrabold text-indigo-400 my-1">{result.readmeQualityScore}%</div>
              <p className="text-[11px] text-slate-500">Comprehensive markdown docs</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Language Breakdown */}
            <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-4">
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                <Code2 className="w-5 h-5 text-cyan-400" /> Language Breakdown
              </h3>

              <div className="space-y-3">
                {result.primaryLanguages.map(lang => (
                  <div key={lang.name}>
                    <div className="flex justify-between text-xs font-bold text-slate-300 mb-1">
                      <span>{lang.name}</span>
                      <span>{lang.percentage}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Profile Insights */}
            <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-4">
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" /> Key Profile Strengths
              </h3>

              <ul className="space-y-3">
                {result.insights.map((insight, idx) => (
                  <li key={idx} className="p-3.5 rounded-2xl bg-slate-900/50 border border-white/5 text-xs text-slate-300 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
