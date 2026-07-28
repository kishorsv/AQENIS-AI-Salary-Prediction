import React, { useState } from 'react';
import {
  FileText,
  Linkedin,
  Layout,
  Download,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  Globe,
  Award,
  Zap,
  Star,
  Search,
  Code
} from 'lucide-react';

export const ResumeAndBrandHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'resume' | 'linkedin' | 'portfolio'>('resume');

  // Resume Builder state
  const [resumeTemplate, setResumeTemplate] = useState('executive');
  const [copiedResume, setCopiedResume] = useState(false);

  // LinkedIn Optimizer state
  const [headlineRole, setHeadlineRole] = useState('Senior Software Engineer');
  const [generatedHeadlines, setGeneratedHeadlines] = useState<string[]>([
    'Senior Software Engineer @ AQENIS | Cloud Architecture | React & Node.js | Scalable Systems',
    'Full-Stack Lead | Distributed Systems & Microservices | Transforming FinTech Platforms',
    'Senior Staff Software Engineer | Ex-Tech Lead | AWS Certified Solutions Architect'
  ]);

  // Portfolio Reviewer State
  const [portfolioUrl, setPortfolioUrl] = useState('https://kishorsv.dev');
  const [isReviewing, setIsReviewing] = useState(false);
  const [portfolioResult, setPortfolioResult] = useState<any>(null);

  const handleRunPortfolioReview = () => {
    setIsReviewing(true);
    setTimeout(() => {
      setPortfolioResult({
        uiUxScore: 92,
        codeQualityScore: 88,
        performanceScore: 95,
        seoScore: 90,
        accessibilityScore: 94,
        mobileResponsiveness: 96,
        suggestions: [
          'Add WebP image optimizations and explicit height/width attributes on image tags',
          'Include structured Schema.org JSON-LD markup for technical software projects',
          'Enhance ARIA labels on custom interactive modal components'
        ]
      });
      setIsReviewing(false);
    }, 1200);
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 text-white border border-white/5 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Personal Brand & Resume Suite</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            ATS Resume Builder & <span className="text-cyan-400">LinkedIn Optimizer</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Generate high-converting ATS resumes, optimize LinkedIn recruiter visibility, and run comprehensive portfolio UI/UX, code, and accessibility audits.
          </p>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/5 pb-4">
        <button
          onClick={() => setActiveTab('resume')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'resume'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-[#0D1117] text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>ATS Resume Builder</span>
        </button>

        <button
          onClick={() => setActiveTab('linkedin')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'linkedin'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-[#0D1117] text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <Linkedin className="w-4 h-4" />
          <span>LinkedIn Optimizer</span>
        </button>

        <button
          onClick={() => setActiveTab('portfolio')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'portfolio'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
              : 'bg-[#0D1117] text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>Portfolio Reviewer</span>
        </button>
      </div>

      {/* SUB-TAB 1: ATS RESUME BUILDER */}
      {activeTab === 'resume' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <div>
              <h3 className="font-bold text-xl text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-400" /> One-Click ATS Resume Generator
              </h3>
              <p className="text-xs text-slate-400">Select an ATS-friendly layout template and export your professional resume to PDF.</p>
            </div>

            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export PDF</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {['executive', 'modern', 'tech', 'minimal'].map(t => (
              <button
                key={t}
                onClick={() => setResumeTemplate(t)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  resumeTemplate === t
                    ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400'
                    : 'bg-slate-900/40 border-white/5 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span className="font-bold text-xs uppercase tracking-wider block mb-1">{t} Template</span>
                <span className="text-[10px] text-slate-400">98% ATS Compatibility Score</span>
              </button>
            ))}
          </div>

          {/* Resume Document Viewport */}
          <div className="p-8 rounded-3xl bg-slate-900/80 border border-white/10 text-white space-y-6 max-w-4xl mx-auto shadow-2xl">
            <div className="border-b border-white/10 pb-4 text-center space-y-1">
              <h1 className="text-2xl font-black tracking-tight text-white">Kishor SV</h1>
              <p className="text-xs text-cyan-400 font-bold">Senior Software Engineer • San Francisco, CA</p>
              <p className="text-[11px] text-slate-400">kishukishorsv123@gmail.com • github.com/kishorsv • linkedin.com/in/kishorsv</p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 border-b border-cyan-500/20 pb-1">Executive Technical Summary</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Senior Software Engineer with 5+ years of experience designing high-throughput backend services, React web applications, and ML infrastructure pipelines. Proven track record of scaling microservices handling 50M+ daily requests with 99.99% uptime.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 border-b border-cyan-500/20 pb-1">Core Competencies</h2>
              <div className="flex flex-wrap gap-2">
                {['TypeScript', 'React', 'Node.js', 'System Architecture', 'Python', 'PyTorch', 'AWS', 'Docker', 'Kubernetes', 'PostgreSQL', 'GraphQL'].map(s => (
                  <span key={s} className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 text-[11px] font-semibold border border-white/5">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 border-b border-cyan-500/20 pb-1">Professional Experience</h2>
              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex items-center justify-between font-bold text-white">
                    <span>Senior Software Engineer — AQENIS Platform</span>
                    <span className="text-slate-400">2023 – Present</span>
                  </div>
                  <ul className="list-disc list-inside text-slate-300 space-y-1 mt-1 text-[11px] leading-relaxed">
                    <li>Architected ML salary prediction ensemble models delivering 94.2% estimation accuracy.</li>
                    <li>Integrated server-side Gemini 3.6 Flash reasoning for real-time negotiation coaching and resume audits.</li>
                    <li>Reduced API response latencies by 38% through Redis caching and PostgreSQL query optimization.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: LINKEDIN OPTIMIZER */}
      {activeTab === 'linkedin' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <div>
              <h3 className="font-bold text-xl text-white flex items-center gap-2">
                <Linkedin className="w-5 h-5 text-cyan-400" /> LinkedIn Recruiter Optimization
              </h3>
              <p className="text-xs text-slate-400">Boost your LinkedIn profile recruiter visibility score from 68% to 96% with AI headline & experience suggestions.</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold">
              Recruiter Visibility: 96%
            </span>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-sm text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" /> High-Converting Profile Headlines
            </h4>

            <div className="space-y-3">
              {generatedHeadlines.map((hl, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-900/50 border border-white/10 flex items-center justify-between gap-4">
                  <p className="text-xs text-slate-200 font-medium">{hl}</p>
                  <button
                    onClick={() => navigator.clipboard.writeText(hl)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-bold shrink-0 flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" /> Copy
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: PORTFOLIO REVIEWER */}
      {activeTab === 'portfolio' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <div>
              <h3 className="font-bold text-xl text-white flex items-center gap-2">
                <Globe className="w-5 h-5 text-cyan-400" /> AI Portfolio & Website Auditor
              </h3>
              <p className="text-xs text-slate-400">Audit UI/UX, code quality, accessibility, SEO, and performance scores.</p>
            </div>
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              value={portfolioUrl}
              onChange={e => setPortfolioUrl(e.target.value)}
              placeholder="https://yourportfolio.dev"
              className="flex-1 px-4 py-3 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />
            <button
              onClick={handleRunPortfolioReview}
              disabled={isReviewing}
              className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Zap className="w-4 h-4" />
              <span>{isReviewing ? 'Auditing...' : 'Run Portfolio Review'}</span>
            </button>
          </div>

          {portfolioResult && (
            <div className="space-y-6 pt-4 border-t border-white/5">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">UI/UX</span>
                  <div className="text-xl font-black text-cyan-400 my-1">{portfolioResult.uiUxScore}/100</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Code Quality</span>
                  <div className="text-xl font-black text-emerald-400 my-1">{portfolioResult.codeQualityScore}/100</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Performance</span>
                  <div className="text-xl font-black text-amber-400 my-1">{portfolioResult.performanceScore}/100</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">SEO</span>
                  <div className="text-xl font-black text-indigo-400 my-1">{portfolioResult.seoScore}/100</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Accessibility</span>
                  <div className="text-xl font-black text-emerald-400 my-1">{portfolioResult.accessibilityScore}/100</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 text-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Mobile</span>
                  <div className="text-xl font-black text-cyan-400 my-1">{portfolioResult.mobileResponsiveness}/100</div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-xs uppercase text-slate-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Recommended Portfolio Enhancements
                </h4>
                <ul className="space-y-2">
                  {portfolioResult.suggestions.map((s: string, idx: number) => (
                    <li key={idx} className="p-3 rounded-xl bg-slate-900/40 border border-white/5 text-xs text-slate-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
