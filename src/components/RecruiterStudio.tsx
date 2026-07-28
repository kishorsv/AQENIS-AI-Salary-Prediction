import React, { useState } from 'react';
import {
  Users,
  Search,
  CheckCircle2,
  Calendar,
  Filter,
  BarChart2,
  Award,
  Sparkles,
  Building,
  Briefcase
} from 'lucide-react';

interface Candidate {
  id: string;
  name: string;
  currentTitle: string;
  matchScore: number;
  expectedSalary: number;
  location: string;
  skills: string[];
  experienceYears: number;
  status: 'Matched' | 'Interviewing' | 'Offer Extended';
}

const CANDIDATES: Candidate[] = [
  {
    id: 'CAND-1',
    name: 'Kishor SV',
    currentTitle: 'Senior Software Engineer',
    matchScore: 96,
    expectedSalary: 185000,
    location: 'San Francisco, CA',
    skills: ['TypeScript', 'React', 'Node.js', 'PyTorch', 'AWS', 'System Design'],
    experienceYears: 5,
    status: 'Matched'
  },
  {
    id: 'CAND-2',
    name: 'Elena Rostova',
    currentTitle: 'Staff Backend Architect',
    matchScore: 92,
    expectedSalary: 210000,
    location: 'New York, NY',
    skills: ['Go', 'Distributed Systems', 'Kubernetes', 'PostgreSQL', 'Kafka'],
    experienceYears: 8,
    status: 'Interviewing'
  },
  {
    id: 'CAND-3',
    name: 'Marcus Chen',
    currentTitle: 'Lead AI Engineer',
    matchScore: 89,
    expectedSalary: 225000,
    location: 'Seattle, WA',
    skills: ['Python', 'PyTorch', 'LLMs', 'C++', 'CUDA', 'Docker'],
    experienceYears: 6,
    status: 'Matched'
  }
];

export const RecruiterStudio: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate>(CANDIDATES[0]);

  const filteredCandidates = CANDIDATES.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 text-white border border-white/5 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            <span>Recruiter & Talent Intelligence Hub</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            AI Candidate Matching & <span className="text-cyan-400">Recruiter Studio</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Rank top candidates based on skill match scores, manage interview schedules, evaluate salary expectations, and collaborate with hiring teams.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Candidate Finder */}
        <div className="lg:col-span-5 bg-[#0D1117] rounded-3xl border border-white/5 p-6 shadow-2xl space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search candidate name, skills..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-white text-xs focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            {filteredCandidates.map(c => {
              const isSelected = selectedCandidate.id === c.id;
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedCandidate(c)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-cyan-500/10 border-cyan-500/30 text-white'
                      : 'bg-slate-900/40 border-white/5 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm">{c.name}</span>
                      <span className="text-[10px] text-slate-400">{c.experienceYears} yrs exp</span>
                    </div>
                    <p className="text-[10px] text-slate-400">{c.currentTitle}</p>
                  </div>

                  <div className="text-right">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold">
                      {c.matchScore}% Match
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Candidate Detailed Inspection */}
        <div className="lg:col-span-7 bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <div>
              <h2 className="font-extrabold text-2xl text-white">{selectedCandidate.name}</h2>
              <p className="text-xs text-slate-400">{selectedCandidate.currentTitle} • {selectedCandidate.location}</p>
            </div>

            <button
              onClick={() => alert(`Interview schedule invite sent to ${selectedCandidate.name}`)}
              className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Interview</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
              <span className="text-[10px] text-slate-400 font-bold uppercase">AI Candidate Match Score</span>
              <div className="text-2xl font-black text-emerald-400 my-1">{selectedCandidate.matchScore}%</div>
              <span className="text-[10px] text-slate-400">Top Tier Candidate</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Expected Salary Target</span>
              <div className="text-2xl font-black text-cyan-400 my-1">${selectedCandidate.expectedSalary.toLocaleString()} USD</div>
              <span className="text-[10px] text-slate-400">Within Budget</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold text-xs uppercase text-slate-400">Verified Technical Skills</h4>
            <div className="flex flex-wrap gap-2">
              {selectedCandidate.skills.map(s => (
                <span key={s} className="px-3 py-1.5 rounded-xl bg-slate-900 text-slate-200 text-xs font-semibold border border-white/10">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
