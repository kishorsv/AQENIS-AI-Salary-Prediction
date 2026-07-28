import React, { useState } from 'react';
import { UserProfile } from '../types';
import {
  Compass,
  Award,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  BookOpen,
  Layers,
  Flame,
  CheckSquare
} from 'lucide-react';

interface CareerRoadmapProps {
  currentUser: UserProfile;
}

export const CareerRoadmap: React.FC<CareerRoadmapProps> = ({ currentUser }) => {
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>({});

  const toggleMilestone = (key: string) => {
    setCompletedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const phases = [
    {
      phase: 'Phase 1: Deep Fundamentals',
      duration: 'Months 1 - 3',
      title: 'Advanced System Architecture & Distributed Systems',
      topics: ['Distributed Systems Design', 'High-Scale Database Sharding & Indexing', 'Event-Driven Architectures (Kafka/RabbitMQ)'],
      actionItems: [
        'Read Designing Data-Intensive Applications by Martin Kleppmann',
        'Build a distributed key-value store with raft consensus in Go or Rust',
        'Implement an inverted search index engine with inverted list compression'
      ]
    },
    {
      phase: 'Phase 2: Cloud Native Orchestration',
      duration: 'Months 4 - 6',
      title: 'Kubernetes, Terraform IaC & Observability',
      topics: ['Kubernetes Helm & Operators', 'Terraform Modular Infrastructure', 'Prometheus & Grafana Observability Dashboards'],
      actionItems: [
        'Complete CKA (Certified Kubernetes Administrator) mock exam',
        'Deploy microservices cluster with ingress routing and TLS termination',
        'Set up automated canary deployment pipeline using ArgoCD'
      ]
    },
    {
      phase: 'Phase 3: AI / LLM Enterprise Integration',
      duration: 'Months 7 - 12',
      title: 'Generative AI Pipelines & Executive Leveling',
      topics: ['Vector Databases (Pinecone/Qdrant)', 'RAG Pipelines with Gemini API', 'System Design & Salary Negotiation Mastery'],
      actionItems: [
        'Build an enterprise document search engine using Gemini API and function calling',
        'Prepare 10 system design interview scenarios with mock peers',
        'Execute targeted counter-offer negotiation strategies for target role offer'
      ]
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 text-white border border-white/5 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>Target Role Strategy Roadmap</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Career Advancement & <span className="text-cyan-400">Skill Progression</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Target Role: <strong className="text-white">{currentUser.desiredRole || 'Senior Software Engineer'}</strong> • Estimated Timeline to Level Up: <span className="text-amber-400 font-bold">12 Months (+35% Earning Potential)</span>
          </p>
        </div>
      </div>

      {/* Roadmap Timeline */}
      <div className="space-y-6">
        {phases.map((p, idx) => (
          <div
            key={p.phase}
            className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/5">
              <div>
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                  {p.phase} • {p.duration}
                </span>
                <h3 className="font-extrabold text-xl text-white my-1">
                  {p.title}
                </h3>
              </div>

              <span className="px-3 py-1 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold shrink-0 self-start sm:self-auto">
                Step {idx + 1} of 3
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Core Topics */}
              <div className="space-y-3">
                <h4 className="font-bold text-xs uppercase text-slate-400 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" /> Core Skill Focus Areas
                </h4>
                <div className="flex flex-wrap gap-2">
                  {p.topics.map(t => (
                    <span key={t} className="px-3 py-1.5 rounded-xl bg-slate-900/60 text-slate-200 text-xs font-semibold border border-white/10">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Checklist */}
              <div className="space-y-3">
                <h4 className="font-bold text-xs uppercase text-slate-400 flex items-center gap-1.5">
                  <CheckSquare className="w-3.5 h-3.5 text-emerald-400" /> Key Milestones & Challenges
                </h4>
                <ul className="space-y-2">
                  {p.actionItems.map((item, i) => {
                    const key = `${idx}-${i}`;
                    const isChecked = !!completedItems[key];
                    return (
                      <li
                        key={i}
                        onClick={() => toggleMilestone(key)}
                        className={`p-3 rounded-xl border text-xs font-medium cursor-pointer transition-all flex items-start gap-2.5 ${
                          isChecked
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 line-through'
                            : 'bg-slate-900/40 border-white/5 text-slate-300 hover:bg-slate-800/80'
                        }`}
                      >
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isChecked ? 'text-emerald-400' : 'text-slate-500'}`} />
                        <span>{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
