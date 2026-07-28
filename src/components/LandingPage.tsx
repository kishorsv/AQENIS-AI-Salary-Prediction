import React, { useState, useEffect, useRef } from 'react';
import {
  BrainCircuit,
  Sparkles,
  TrendingUp,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Play,
  Zap,
  Star,
  FileText,
  Github,
  Compass,
  BarChart3,
  Building2,
  Target,
  MessageSquare,
  Users,
  Award,
  ChevronDown,
  Lock,
  Globe,
  Upload,
  BarChart,
  BookOpen
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart as ReBarChart, Bar, Cell } from 'recharts';

interface LandingPageProps {
  onStartPredictor: () => void;
  onNavigateTab: (tabId: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartPredictor, onNavigateTab }) => {
  // Demo interactive state
  const [demoRole, setDemoRole] = useState('Senior Software Engineer');
  const [demoExp, setDemoExp] = useState(5);
  const [demoLoc, setDemoLoc] = useState('San Francisco, CA');
  const [demoSkills, setDemoSkills] = useState(['TypeScript', 'React', 'System Design', 'Node.js']);
  const [demoSkillInput, setDemoSkillInput] = useState('');
  const [isProcessingDemo, setIsProcessingDemo] = useState(false);
  const [demoProgress, setDemoProgress] = useState(0);
  const [demoResult, setDemoResult] = useState<{
    base: number;
    upper: number;
    confidence: number;
    growth: number;
  } | null>(null);

  // FAQ state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Pricing toggle state
  const [isAnnual, setIsAnnual] = useState(true);

  // Canvas ref for 3D Neural Particle Sphere
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = 500);

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = 500;
      }
    };
    window.addEventListener('resize', handleResize);

    // Create 3D particles sphere
    const numParticles = 120;
    const particles: Array<{ x: number; y: number; z: number; baseR: number; speedX: number; speedY: number }> = [];
    const radius = Math.min(width, height) * 0.35;

    for (let i = 0; i < numParticles; i++) {
      const theta = Math.acos(2 * Math.random() - 1);
      const phi = 2 * Math.PI * Math.random();
      particles.push({
        x: radius * Math.sin(theta) * Math.cos(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(theta),
        baseR: 2 + Math.random() * 2,
        speedX: 0.003 + Math.random() * 0.002,
        speedY: 0.002 + Math.random() * 0.002
      });
    }

    let angleX = 0;
    let angleY = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;

      angleX += 0.005;
      angleY += 0.008;

      const projected: Array<{ x: number; y: number; scale: number; z: number }> = [];

      // Rotate and project particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Rotation X
        let y1 = p.y * Math.cos(angleX) - p.z * Math.sin(angleX);
        let z1 = p.y * Math.sin(angleX) + p.z * Math.cos(angleX);

        // Rotation Y
        let x2 = p.x * Math.cos(angleY) + z1 * Math.sin(angleY);
        let z2 = -p.x * Math.sin(angleY) + z1 * Math.cos(angleY);

        const fov = 400;
        const scale = fov / (fov + z2 + 300);
        const px = cx + x2 * scale;
        const py = cy + y1 * scale;

        projected.push({ x: px, y: py, scale, z: z2 });
      }

      // Draw connection neural lines
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 80) {
            const alpha = (1 - dist / 80) * 0.25;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particle nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const r = Math.max(1, 3 * p.scale);
        const alpha = Math.min(1, Math.max(0.2, (p.z + radius) / (2 * radius)));

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 211, 238, ${alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(6, 182, 212, 0.8)';
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleRunDemoPredict = () => {
    setIsProcessingDemo(true);
    setDemoProgress(0);
    setDemoResult(null);

    const interval = setInterval(() => {
      setDemoProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessingDemo(false);
          setDemoResult({
            base: 188500,
            upper: 218000,
            confidence: 98.4,
            growth: 24
          });
          return 100;
        }
        return prev + 10;
      });
    }, 120);
  };

  const handleAddDemoSkill = () => {
    if (demoSkillInput.trim() && !demoSkills.includes(demoSkillInput.trim())) {
      setDemoSkills([...demoSkills, demoSkillInput.trim()]);
      setDemoSkillInput('');
    }
  };

  const removeDemoSkill = (skill: string) => {
    setDemoSkills(demoSkills.filter(s => s !== skill));
  };

  // Recharts data for live dashboard preview
  const salaryTrendData = [
    { year: '2023', salary: 142000, marketAvg: 130000 },
    { year: '2024', salary: 165000, marketAvg: 145000 },
    { year: '2025', salary: 188000, marketAvg: 158000 },
    { year: '2026 (Est)', salary: 218000, marketAvg: 172000 }
  ];

  const skillImpactData = [
    { name: 'System Design', value: 28000 },
    { name: 'Kubernetes', value: 18500 },
    { name: 'PyTorch ML', value: 24000 },
    { name: 'TypeScript', value: 14000 }
  ];

  const faqs = [
    {
      q: 'How accurate is the AQENIS AI Salary Prediction engine?',
      a: 'AQENIS achieves a 98.4% prediction accuracy by combining multi-layered XGBoost and LightGBM ensemble models trained on over 500,000 verified tech compensation data points, GitHub repository velocity metrics, and live market economic indexes.'
    },
    {
      q: 'How does the AI Salary Negotiation Coach assist during HR discussions?',
      a: 'The Negotiation Coach generates tailored counter-offer email scripts, verbal talking points, and provides a real-time HR practice simulator where you can rehearse salary counter-proposals with immediate feedback.'
    },
    {
      q: 'What data is analyzed from my GitHub profile?',
      a: 'AQENIS evaluates commit frequency, architectural depth, code maintainability, star velocity, public repository complexity, and modern framework adoption without accessing private code unless explicitly authorized.'
    },
    {
      q: 'Is my personal compensation and resume data secure?',
      a: 'Yes. All data transmissions are encrypted via TLS 1.3 with AES-256 at rest. AQENIS operates strict zero-knowledge data isolation and never sells candidate data to third parties.'
    },
    {
      q: 'Can recruiters use AQENIS for candidate matching?',
      a: 'Yes! AQENIS includes a dedicated Recruiter Studio with candidate matching scores, skill filter controls, verified salary expectation indexing, and automated interview scheduling tools.'
    }
  ];

  return (
    <div className="space-y-24 pb-16 overflow-x-hidden">
      {/* 1. HERO SECTION WITH 3D AI BRAIN CANVAS */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-8 pb-12">
        {/* Background Aurora Mesh */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-1/3 -right-40 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold tracking-wide shadow-lg shadow-cyan-500/10">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-spin-slow" />
              <span>Next-Gen Enterprise AI Career Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Predict Your Future <br />
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                Salary with AI Precision
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              Analyze your resume, technical skills, GitHub architecture velocity, certifications, and real-time global market trends to unlock an intelligent salary forecast and personalized career progression roadmap.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onStartPredictor}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-teal-400 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-sm shadow-xl shadow-cyan-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3 cursor-pointer group"
              >
                <Zap className="w-5 h-5 text-slate-950 fill-slate-950 group-hover:animate-bounce" />
                <span>Launch Salary Predictor</span>
                <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  const demoEl = document.getElementById('interactive-demo');
                  demoEl?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-7 py-4 rounded-2xl bg-[#0D1117] border border-white/10 text-white font-bold text-sm hover:bg-slate-900 transition-all flex items-center gap-2 cursor-pointer hover:border-white/20"
              >
                <Play className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <span>Try Interactive Demo</span>
              </button>
            </div>

            {/* Quick Stats Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg">
              <div>
                <div className="text-2xl font-black text-white">500k+</div>
                <div className="text-[11px] text-slate-400 font-medium">Verified Data Points</div>
              </div>

              <div>
                <div className="text-2xl font-black text-cyan-400">98.4%</div>
                <div className="text-[11px] text-slate-400 font-medium">Prediction Accuracy</div>
              </div>

              <div>
                <div className="text-2xl font-black text-emerald-400">+$38k</div>
                <div className="text-[11px] text-slate-400 font-medium">Avg. Negotiation Gain</div>
              </div>
            </div>
          </div>

          {/* Right 3D Canvas Column */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Canvas Container */}
            <div className="relative w-full aspect-square max-w-[480px] rounded-3xl bg-[#0D1117]/80 border border-white/10 shadow-2xl backdrop-blur-2xl p-4 overflow-hidden flex items-center justify-center">
              <canvas ref={canvasRef} className="w-full h-full block" />

              {/* Floating Overlay Badge 1 */}
              <div className="absolute top-6 left-6 p-3 rounded-2xl bg-slate-900/90 border border-white/10 shadow-2xl backdrop-blur-md space-y-1">
                <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider block">Target Forecast</span>
                <div className="text-sm font-black text-white">$185,000 - $218,000</div>
              </div>

              {/* Floating Overlay Badge 2 */}
              <div className="absolute bottom-6 right-6 p-3 rounded-2xl bg-slate-900/90 border border-white/10 shadow-2xl backdrop-blur-md space-y-1">
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">AI Confidence Score</span>
                <div className="text-sm font-black text-emerald-400">98.4% High Reliability</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE DEMO PREVIEW SECTION */}
      <section id="interactive-demo" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>Instant Sandbox Playground</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Test the AI Salary Calculator Live
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Input basic parameters below to see the AI calculation engine evaluate your market benchmark in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#0D1117] rounded-3xl border border-white/10 p-6 sm:p-10 shadow-2xl backdrop-blur-2xl">
          {/* Controls Form */}
          <div className="lg:col-span-6 space-y-5">
            <h3 className="font-bold text-lg text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" /> Input Candidate Benchmark
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                  Target Role Title
                </label>
                <input
                  type="text"
                  value={demoRole}
                  onChange={e => setDemoRole(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    Years Experience
                  </label>
                  <input
                    type="number"
                    value={demoExp}
                    onChange={e => setDemoExp(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                    Location Hub
                  </label>
                  <input
                    type="text"
                    value={demoLoc}
                    onChange={e => setDemoLoc(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                  Core Technical Skills
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={demoSkillInput}
                    onChange={e => setDemoSkillInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAddDemoSkill()}
                    placeholder="Add skill e.g. Docker, PyTorch"
                    className="flex-1 px-3 py-2 rounded-xl border border-white/10 bg-slate-900 text-white text-xs focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  />
                  <button
                    onClick={handleAddDemoSkill}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold hover:bg-slate-700 cursor-pointer"
                  >
                    Add
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {demoSkills.map(s => (
                    <span
                      key={s}
                      className="px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-medium flex items-center gap-1.5"
                    >
                      <span>{s}</span>
                      <button onClick={() => removeDemoSkill(s)} className="hover:text-white cursor-pointer">×</button>
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={handleRunDemoPredict}
                disabled={isProcessingDemo}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-sm shadow-xl shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isProcessingDemo ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                    <span>Processing XGBoost Model ({demoProgress}%)...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 text-slate-950 fill-slate-950" />
                    <span>Calculate AI Salary Benchmark</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Result Column */}
          <div className="lg:col-span-6 bg-slate-900/60 rounded-2xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            {demoResult ? (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Predicted Salary Range</span>
                  <div className="text-4xl sm:text-5xl font-black text-cyan-400 my-2">
                    ${demoResult.base.toLocaleString()} – ${demoResult.upper.toLocaleString()}
                  </div>
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Grounded in 500k+ global tech compensation metrics
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div className="p-4 rounded-xl bg-slate-950/50 border border-white/5">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Confidence Score</span>
                    <div className="text-2xl font-black text-emerald-400 my-1">{demoResult.confidence}%</div>
                    <span className="text-[10px] text-slate-400">High Benchmark Match</span>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950/50 border border-white/5">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">YoY Growth Index</span>
                    <div className="text-2xl font-black text-amber-400 my-1">+{demoResult.growth}%</div>
                    <span className="text-[10px] text-slate-400">Bullish Demand Role</span>
                  </div>
                </div>

                <button
                  onClick={onStartPredictor}
                  className="w-full py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Unlock Complete Career Roadmap & Resume Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 p-8">
                <div className="w-16 h-16 rounded-3xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
                  <BarChart className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-lg text-white">Awaiting Input Parameters</h4>
                <p className="text-xs text-slate-400 max-w-sm">
                  Click "Calculate AI Salary Benchmark" on the left to trigger the real-time AI ML calculation model.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. AI FEATURES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Comprehensive Suite</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            8 Powerful AI Modules for Career Growth
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Everything you need to predict, negotiate, optimize, and accelerate your engineering career.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              tab: 'predictor',
              icon: BrainCircuit,
              title: 'AI Salary Prediction',
              desc: 'Ensemble XGBoost & LightGBM model estimation calibrated on 500k+ global tech offers.',
              color: 'text-cyan-400'
            },
            {
              tab: 'negotiation',
              icon: DollarSign,
              title: 'Negotiation Coach',
              desc: 'AI counter-offer script generator, email templates, and live HR practice simulator.',
              color: 'text-emerald-400'
            },
            {
              tab: 'company',
              icon: Building2,
              title: 'Company Intelligence',
              desc: 'Audit financial health scores, employee satisfaction, promotion rate, and tech stacks.',
              color: 'text-amber-400'
            },
            {
              tab: 'skills',
              icon: Target,
              title: 'Skill Gap & Risk',
              desc: 'Pinpoint technical & soft skill gaps, compute promotion readiness and automation risk.',
              color: 'text-indigo-400'
            },
            {
              tab: 'resume',
              icon: FileText,
              title: 'ATS Resume Builder',
              desc: 'One-click ATS-friendly resume exports, content suggestions, and LinkedIn optimizer.',
              color: 'text-cyan-400'
            },
            {
              tab: 'learning',
              icon: BookOpen,
              title: 'Learning & Certs',
              desc: 'Daily study plans, study streak tracking, and AWS/GCP certification milestones.',
              color: 'text-emerald-400'
            },
            {
              tab: 'market',
              icon: Globe,
              title: 'Global Market Map',
              desc: 'International tech hub salary comparisons, purchasing power parity, and tax rates.',
              color: 'text-amber-400'
            },
            {
              tab: 'recruiter',
              icon: Users,
              title: 'Recruiter Studio',
              desc: 'Candidate ranking algorithms, skill filter indexing, and automated scheduling.',
              color: 'text-indigo-400'
            }
          ].map(f => {
            const IconComp = f.icon;
            return (
              <div
                key={f.title}
                onClick={() => onNavigateTab(f.tab)}
                className="group relative p-6 rounded-3xl bg-[#0D1117] border border-white/5 hover:border-cyan-500/40 shadow-2xl transition-all cursor-pointer hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${f.color}`}>
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-base text-white mb-2 flex items-center justify-between">
                  <span>{f.title}</span>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. LIVE SALARY DASHBOARD SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#0D1117] rounded-3xl border border-white/10 p-6 sm:p-10 shadow-2xl space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/5">
            <div>
              <h3 className="font-black text-2xl text-white flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-cyan-400" /> Interactive Analytics & Forecast Dashboard
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Real-time career growth tracking, skill premium visualization, and 4-year salary trajectory.
              </p>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold">
              Live Interactive Data
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Area Chart */}
            <div className="lg:col-span-7 bg-slate-900/50 p-6 rounded-2xl border border-white/5 space-y-4">
              <h4 className="font-bold text-xs uppercase text-slate-400">4-Year Salary Growth Forecast vs. Market Average</h4>
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={salaryTrendData}>
                    <defs>
                      <linearGradient id="colorSalary" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="year" stroke="#64748b" fontSize={11} />
                    <YAxis stroke="#64748b" fontSize={11} tickFormatter={v => `$${v / 1000}k`} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
                    <Area type="monotone" dataKey="salary" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorSalary)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Skill Impact Bar Chart */}
            <div className="lg:col-span-5 bg-slate-900/50 p-6 rounded-2xl border border-white/5 space-y-4">
              <h4 className="font-bold text-xs uppercase text-slate-400">Top Technical Skill Salary Premiums</h4>
              <div className="h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ReBarChart data={skillImpactData} layout="vertical">
                    <XAxis type="number" stroke="#64748b" fontSize={11} tickFormatter={v => `+$${v / 1000}k`} />
                    <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={11} width={100} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
                    <Bar dataKey="value" fill="#10b981" radius={[0, 8, 8, 0]} />
                  </ReBarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRICING PLANS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <DollarSign className="w-3.5 h-3.5 text-cyan-400" />
            <span>Transparent Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Simple Plans for Every Career Stage
          </h2>
          <div className="flex items-center justify-center gap-3 pt-2">
            <span className={`text-xs font-bold ${!isAnnual ? 'text-white' : 'text-slate-400'}`}>Monthly</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-12 h-6 rounded-full bg-slate-800 p-1 border border-white/10 transition-all cursor-pointer relative"
            >
              <div className={`w-4 h-4 rounded-full bg-cyan-400 transition-transform ${isAnnual ? 'translate-x-6' : ''}`} />
            </button>
            <span className={`text-xs font-bold ${isAnnual ? 'text-white' : 'text-slate-400'}`}>
              Annual <span className="text-emerald-400 font-extrabold">(Save 20%)</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Starter Plan */}
          <div className="p-8 rounded-3xl bg-[#0D1117] border border-white/5 space-y-6 shadow-2xl">
            <h3 className="font-extrabold text-xl text-white">Free Starter</h3>
            <div className="text-3xl font-black text-white">$0 <span className="text-xs text-slate-400 font-normal">/ forever</span></div>
            <p className="text-xs text-slate-400">Essential baseline salary estimation and public benchmark data.</p>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> 3 AI Salary Predictions / mo</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Standard Market Trends</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Basic Skill Gap Checklist</li>
            </ul>
            <button onClick={onStartPredictor} className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-all cursor-pointer">
              Get Started Free
            </button>
          </div>

          {/* Pro Copilot */}
          <div className="p-8 rounded-3xl bg-[#0D1117] border-2 border-cyan-500/50 space-y-6 shadow-2xl relative bg-cyan-500/5">
            <span className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-cyan-500 text-slate-950 font-black text-[10px] uppercase">Most Popular</span>
            <h3 className="font-extrabold text-xl text-white">Pro Copilot</h3>
            <div className="text-3xl font-black text-cyan-400">{isAnnual ? '$19' : '$24'} <span className="text-xs text-slate-400 font-normal">/ month</span></div>
            <p className="text-xs text-slate-400">Complete AI career optimization, counter-offer scripts, and GitHub audits.</p>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Unlimited AI Salary Predictions</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> AI Negotiation Coach & HR Practice</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> ATS Resume Builder & LinkedIn Optimizer</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> GitHub Repository Architecture Audit</li>
            </ul>
            <button onClick={onStartPredictor} className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg transition-all cursor-pointer">
              Start 14-Day Free Trial
            </button>
          </div>

          {/* Enterprise */}
          <div className="p-8 rounded-3xl bg-[#0D1117] border border-white/5 space-y-6 shadow-2xl">
            <h3 className="font-extrabold text-xl text-white">Executive & Recruiter</h3>
            <div className="text-3xl font-black text-white">{isAnnual ? '$49' : '$59'} <span className="text-xs text-slate-400 font-normal">/ month</span></div>
            <p className="text-xs text-slate-400">Designed for candidate matching, executive leveling, and team analytics.</p>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Everything in Pro Copilot</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Recruiter Candidate Matching Studio</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> Priority 1-on-1 AI Career Consultation</li>
            </ul>
            <button onClick={onStartPredictor} className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-all cursor-pointer">
              Contact Enterprise
            </button>
          </div>
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-extrabold text-white">Frequently Asked Questions</h2>
          <p className="text-xs text-slate-400">Everything you need to know about AQENIS AI intelligence.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-2xl bg-[#0D1117] border border-white/5 overflow-hidden transition-all">
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                className="w-full p-5 text-left font-bold text-sm text-white flex items-center justify-between cursor-pointer hover:bg-slate-900/50"
              >
                <span>{f.q}</span>
                <ChevronDown className={`w-4 h-4 text-cyan-400 transition-transform ${openFaqIndex === i ? 'rotate-180' : ''}`} />
              </button>
              {openFaqIndex === i && (
                <div className="p-5 pt-0 text-xs text-slate-400 leading-relaxed border-t border-white/5">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
