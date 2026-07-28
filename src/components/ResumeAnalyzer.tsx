import React, { useState } from 'react';
import { ResumeAnalysisResult } from '../types';
import {
  FileText,
  Upload,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Award,
  ArrowRight,
  RefreshCw,
  FileCheck,
  AlignLeft,
  ListChecks
} from 'lucide-react';

export const ResumeAnalyzer: React.FC = () => {
  const [resumeText, setResumeText] = useState(`SENIOR FULL STACK ENGINEER
5+ years of experience building high-scale web applications using TypeScript, React, Node.js, Express, and PostgreSQL.
Led architecture for microservices serving 1M+ active users. Integrated REST and GraphQL APIs with automated unit test suites.
Experienced with Docker container deployment, Git, Tailwind CSS, and CI/CD pipelines.`);
  const [targetRole, setTargetRole] = useState('Senior Full Stack Developer');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysisResult | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim()) return;

    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/analyze-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, targetRole })
      });
      const data = await res.json();
      setAnalysisResult(data);
    } catch (err) {
      console.error('Error analyzing resume:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setResumeText(event.target.result.toString());
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 text-white border border-white/5 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <FileCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI ATS Resume Optimizer • Gemini 3.6 Flash</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Resume & ATS <span className="text-cyan-400">Parser Engine</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Upload your resume or paste text to run an instant ATS scan. Identify missing keywords, grammar issues, formatting gaps, and actionable steps to boost recruiter response rates.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Form: Input Resume Text or File */}
        <form onSubmit={handleAnalyze} className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <h3 className="font-bold text-lg text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-cyan-400" /> Resume Content
            </h3>

            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold hover:bg-cyan-500/20 cursor-pointer transition-all">
              <Upload className="w-3.5 h-3.5" /> Upload File (TXT/PDF)
              <input type="file" accept=".txt,.pdf,.docx" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Target Role Alignment
            </label>
            <input
              type="text"
              value={targetRole}
              onChange={e => setTargetRole(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900/60 text-slate-100 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              placeholder="e.g. Senior Full Stack Developer"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Paste Resume Content
            </label>
            <textarea
              rows={10}
              value={resumeText}
              onChange={e => setResumeText(e.target.value)}
              className="w-full p-4 rounded-2xl border border-white/10 bg-slate-900/60 text-slate-100 text-xs font-mono leading-relaxed focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              placeholder="Paste text from your CV or resume here..."
              required
            />
          </div>

          <button
            type="submit"
            disabled={isAnalyzing}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold text-sm shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Scanning ATS Score...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" /> Run AI ATS Resume Analysis
              </>
            )}
          </button>
        </form>

        {/* Right Output: Analysis Diagnostics */}
        <div className="space-y-6">
          {analysisResult ? (
            <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <div>
                  <h3 className="font-bold text-xl text-white">
                    ATS Audit Results
                  </h3>
                  <p className="text-xs text-slate-400">
                    Role: <span className="font-bold text-cyan-400">{targetRole}</span>
                  </p>
                </div>

                <div className="text-right">
                  <div className="text-3xl font-black text-cyan-400">
                    {analysisResult.overallScore} / 100
                  </div>
                  <span className="text-[10px] uppercase font-bold text-slate-500">Overall ATS Score</span>
                </div>
              </div>

              {/* Gauges */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/10 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">ATS Pass</span>
                  <div className="text-xl font-extrabold text-emerald-400 my-0.5">{analysisResult.atsScore}%</div>
                </div>
                <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/10 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Grammar</span>
                  <div className="text-xl font-extrabold text-cyan-400 my-0.5">{analysisResult.grammarFormattingScore}%</div>
                </div>
                <div className="p-3 rounded-2xl bg-slate-900/60 border border-white/10 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Keywords</span>
                  <div className="text-xl font-extrabold text-indigo-400 my-0.5">{analysisResult.keywordScore}%</div>
                </div>
              </div>

              {/* Missing Keywords */}
              {analysisResult.missingKeywords?.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-bold text-xs uppercase text-amber-400 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" /> Critical Missing Keywords
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {analysisResult.missingKeywords.map(kw => (
                      <span key={kw} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                        + {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Items */}
              <div className="space-y-2">
                <h4 className="font-bold text-xs uppercase text-white flex items-center gap-1.5">
                  <ListChecks className="w-3.5 h-3.5 text-cyan-400" /> Action Items to Improve Resume
                </h4>
                <ul className="space-y-2">
                  {analysisResult.actionItems?.map((item, idx) => (
                    <li key={idx} className="text-xs text-slate-300 flex items-start gap-2 bg-slate-900/40 p-2.5 rounded-xl border border-white/5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-8 shadow-2xl text-center flex flex-col items-center justify-center min-h-[400px] text-slate-500 space-y-3">
              <FileCheck className="w-12 h-12 text-slate-700" />
              <h4 className="font-bold text-base text-slate-300">No Resume Analyzed Yet</h4>
              <p className="text-xs max-w-sm">
                Paste your resume content on the left and click "Run AI ATS Resume Analysis" to get an immediate feedback breakdown.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
