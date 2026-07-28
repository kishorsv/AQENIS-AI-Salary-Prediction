import React, { useState } from 'react';
import { PredictionInput, UserProfile } from '../types';
import {
  Brain,
  Sparkles,
  Building2,
  GraduationCap,
  Briefcase,
  MapPin,
  Laptop,
  Code,
  Layers,
  Award,
  Zap,
  Sliders,
  CheckCircle2,
  Plus,
  X
} from 'lucide-react';

interface SalaryPredictorProps {
  onPredict: (input: PredictionInput) => void;
  isPredicting: boolean;
  currentUser: UserProfile;
}

export const SalaryPredictor: React.FC<SalaryPredictorProps> = ({
  onPredict,
  isPredicting,
  currentUser
}) => {
  const [jobTitle, setJobTitle] = useState(currentUser.currentRole || 'Software Engineer');
  const [desiredRole, setDesiredRole] = useState(currentUser.desiredRole || 'Senior Software Engineer');
  const [yearsExperience, setYearsExperience] = useState(currentUser.yearsExperience || 4);
  const [educationLevel, setEducationLevel] = useState<string>(currentUser.educationLevel || 'Bachelor');
  const [collegeTier, setCollegeTier] = useState<'Top Tier' | 'Mid Tier' | 'Standard' | 'Self-Learner'>('Top Tier');
  const [locationCountry, setLocationCountry] = useState(currentUser.country || 'United States');
  const [locationCity, setLocationCity] = useState(currentUser.city || 'San Francisco');
  const [companySize, setCompanySize] = useState<'Startup (<50)' | 'Mid-size (50-500)' | 'Enterprise (500-5000)' | 'Tech Giant (5000+)'>('Enterprise (500-5000)');
  const [remotePreference, setRemotePreference] = useState<'Onsite' | 'Hybrid' | 'Remote'>(currentUser.remotePreference || 'Hybrid');
  const [currency, setCurrency] = useState('USD');

  const [skills, setSkills] = useState<string[]>(currentUser.skills.length > 0 ? currentUser.skills : ['TypeScript', 'React', 'Node.js', 'System Design']);
  const [cloudSkills, setCloudSkills] = useState<string[]>(['AWS', 'Docker', 'Kubernetes']);
  const [certifications, setCertifications] = useState<string[]>(currentUser.certifications.length > 0 ? currentUser.certifications : ['AWS Certified Solutions Architect']);

  const [newSkillInput, setNewSkillInput] = useState('');
  const [newCloudInput, setNewCloudInput] = useState('');

  // Quick Preset Handlers
  const applyPreset = (presetType: 'aiml' | 'fullstack' | 'devops' | 'entry') => {
    if (presetType === 'aiml') {
      setJobTitle('Data Scientist');
      setDesiredRole('AI / LLM Engineer');
      setYearsExperience(5);
      setSkills(['Python', 'PyTorch', 'TensorFlow', 'LangChain / LlamaIndex', 'System Design']);
      setCloudSkills(['GCP', 'AWS', 'Docker']);
      setCertifications(['Google Cloud Machine Learning Engineer']);
      setLocationCountry('United States');
      setLocationCity('San Francisco');
      setCompanySize('Tech Giant (5000+)');
    } else if (presetType === 'fullstack') {
      setJobTitle('Full Stack Developer');
      setDesiredRole('Senior Full Stack Developer');
      setYearsExperience(6);
      setSkills(['TypeScript', 'React / Next.js', 'Node.js', 'PostgreSQL / SQL', 'System Design']);
      setCloudSkills(['AWS', 'Docker', 'Terraform']);
      setCertifications(['AWS Certified Solutions Architect']);
      setLocationCountry('United States');
      setLocationCity('New York');
      setCompanySize('Enterprise (500-5000)');
    } else if (presetType === 'devops') {
      setJobTitle('DevOps Engineer');
      setDesiredRole('Cloud Architect');
      setYearsExperience(7);
      setSkills(['Go (Golang)', 'Python', 'System Design', 'Linux']);
      setCloudSkills(['Kubernetes', 'AWS', 'Terraform', 'Docker']);
      setCertifications(['CKA (Kubernetes Admin)', 'AWS Certified Solutions Architect']);
      setLocationCountry('United Kingdom');
      setLocationCity('London');
      setCompanySize('Enterprise (500-5000)');
    } else if (presetType === 'entry') {
      setJobTitle('Frontend Developer');
      setDesiredRole('Software Engineer');
      setYearsExperience(1);
      setSkills(['TypeScript', 'React', 'HTML/CSS', 'Tailwind CSS']);
      setCloudSkills(['Docker']);
      setCertifications([]);
      setLocationCountry('India');
      setLocationCity('Bangalore');
      setCompanySize('Mid-size (50-500)');
    }
  };

  const handleAddSkill = () => {
    if (newSkillInput.trim() && !skills.includes(newSkillInput.trim())) {
      setSkills([...skills, newSkillInput.trim()]);
      setNewSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleAddCloud = () => {
    if (newCloudInput.trim() && !cloudSkills.includes(newCloudInput.trim())) {
      setCloudSkills([...cloudSkills, newCloudInput.trim()]);
      setNewCloudInput('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPredict({
      jobTitle,
      desiredRole,
      yearsExperience,
      educationLevel,
      collegeTier,
      skills,
      frameworks: ['React / Next.js', 'Express.js'],
      cloudSkills,
      certifications,
      locationCountry,
      locationCity,
      companySize,
      remotePreference,
      currency,
      githubUsername: currentUser.githubUsername,
      resumeText: currentUser.resumeFileName ? `Resume attached: ${currentUser.resumeFileName}` : ''
    });
  };

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 sm:p-10 text-white shadow-2xl border border-white/5">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Ensemble ML Engine • 420K+ Market Data Points</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
            Predict Your Real <span className="text-cyan-400">AI Market Salary</span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Enter your professional profile, skills, education, and target location. Our ensemble models (XGBoost, LightGBM, Random Forest, CatBoost, Neural Networks) analyze real-time job market benchmarks to calculate your precise earning potential.
          </p>

          {/* Quick Presets */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 mr-2 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-400" /> Demo Presets:
            </span>
            <button
              type="button"
              onClick={() => applyPreset('aiml')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/20 transition-all cursor-pointer"
            >
              🤖 AI/LLM Specialist
            </button>
            <button
              type="button"
              onClick={() => applyPreset('fullstack')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 border border-blue-500/20 transition-all cursor-pointer"
            >
              💻 Senior Full-Stack
            </button>
            <button
              type="button"
              onClick={() => applyPreset('devops')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 transition-all cursor-pointer"
            >
              ☁️ Cloud Architect
            </button>
            <button
              type="button"
              onClick={() => applyPreset('entry')}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/20 transition-all cursor-pointer"
            >
              🚀 Entry/Mid Frontend
            </button>
          </div>
        </div>
      </div>

      {/* Main Prediction Form */}
      <form onSubmit={handleSubmit} className="bg-[#0D1117] dark:bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-8">
        
        {/* Section 1: Role & Experience */}
        <div>
          <div className="flex items-center gap-2 pb-3 mb-6 border-b border-white/5 text-slate-100">
            <Briefcase className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-lg text-white">1. Role & Experience</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Current Job Title
              </label>
              <input
                type="text"
                value={jobTitle}
                onChange={e => setJobTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900/60 text-slate-100 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                placeholder="e.g. Software Engineer"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Desired Target Role
              </label>
              <input
                type="text"
                value={desiredRole}
                onChange={e => setDesiredRole(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900/60 text-slate-100 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                placeholder="e.g. Senior Software Engineer"
                required
              />
            </div>

            <div className="md:col-span-2">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Years of Professional Experience
                </label>
                <span className="text-sm font-bold text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                  {yearsExperience} Years
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="25"
                step="1"
                value={yearsExperience}
                onChange={e => setYearsExperience(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                <span>0 Yrs (Entry)</span>
                <span>5 Yrs (Mid)</span>
                <span>10 Yrs (Senior)</span>
                <span>15+ Yrs (Staff/Lead)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Education & College */}
        <div>
          <div className="flex items-center gap-2 pb-3 mb-6 border-b border-white/5 text-slate-100">
            <GraduationCap className="w-5 h-5 text-blue-400" />
            <h3 className="font-bold text-lg text-white">2. Education & Pedigree</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Highest Education Level
              </label>
              <select
                value={educationLevel}
                onChange={e => setEducationLevel(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900/60 text-slate-100 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              >
                <option value="Bachelor" className="bg-slate-900 text-white">Bachelor Degree (B.S. / B.Tech / B.E.)</option>
                <option value="Master" className="bg-slate-900 text-white">Master Degree (M.S. / M.Tech / MBA)</option>
                <option value="Doctorate" className="bg-slate-900 text-white">Doctorate / Ph.D.</option>
                <option value="Bootcamp" className="bg-slate-900 text-white">Coding Bootcamp Graduate</option>
                <option value="Self-Taught" className="bg-slate-900 text-white">Self-Taught Developer</option>
                <option value="High School" className="bg-slate-900 text-white">High School / Associate</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                University / Institution Tier
              </label>
              <select
                value={collegeTier}
                onChange={e => setCollegeTier(e.target.value as any)}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900/60 text-slate-100 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              >
                <option value="Top Tier" className="bg-slate-900 text-white">Top Tier (Ivy League / IIT / NIT / Top 50 Global)</option>
                <option value="Mid Tier" className="bg-slate-900 text-white">Mid Tier Regional University</option>
                <option value="Standard" className="bg-slate-900 text-white">Standard Accredited College</option>
                <option value="Self-Learner" className="bg-slate-900 text-white">Self-Taught / Online Certification Path</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 3: Technical Skills & Cloud Stack */}
        <div>
          <div className="flex items-center gap-2 pb-3 mb-6 border-b border-white/5 text-slate-100">
            <Code className="w-5 h-5 text-indigo-400" />
            <h3 className="font-bold text-lg text-white">3. Technical Skills & Cloud Stack</h3>
          </div>

          <div className="space-y-6">
            {/* Tech Skills */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Core Programming Languages & Tech Stack
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {skills.map(s => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                  >
                    <span>{s}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(s)}
                      className="hover:text-red-400 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkillInput}
                  onChange={e => setNewSkillInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); } }}
                  placeholder="Add skill (e.g., PyTorch, System Design, Rust) & press Enter"
                  className="flex-1 px-4 py-2 rounded-xl border border-white/10 bg-slate-900/60 text-slate-100 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-white/10 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
            </div>

            {/* Cloud & Infrastructure Skills */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Cloud, DevOps & Infrastructure
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {cloudSkills.map(c => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                  >
                    <span>{c}</span>
                    <button
                      type="button"
                      onClick={() => setCloudSkills(cloudSkills.filter(x => x !== c))}
                      className="hover:text-red-400 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCloudInput}
                  onChange={e => setNewCloudInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddCloud(); } }}
                  placeholder="Add cloud tool (e.g., Kubernetes, GCP, Terraform)"
                  className="flex-1 px-4 py-2 rounded-xl border border-white/10 bg-slate-900/60 text-slate-100 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddCloud}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-white/10 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Location, Company & Remote */}
        <div>
          <div className="flex items-center gap-2 pb-3 mb-6 border-b border-white/5 text-slate-100">
            <MapPin className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-lg text-white">4. Location & Employment Dynamics</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Country
              </label>
              <select
                value={locationCountry}
                onChange={e => setLocationCountry(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900/60 text-slate-100 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              >
                <option value="United States" className="bg-slate-900 text-white">United States</option>
                <option value="United Kingdom" className="bg-slate-900 text-white">United Kingdom</option>
                <option value="Germany" className="bg-slate-900 text-white">Germany</option>
                <option value="Canada" className="bg-slate-900 text-white">Canada</option>
                <option value="Australia" className="bg-slate-900 text-white">Australia</option>
                <option value="India" className="bg-slate-900 text-white">India</option>
                <option value="Singapore" className="bg-slate-900 text-white">Singapore</option>
                <option value="Japan" className="bg-slate-900 text-white">Japan</option>
                <option value="United Arab Emirates" className="bg-slate-900 text-white">United Arab Emirates</option>
                <option value="Switzerland" className="bg-slate-900 text-white">Switzerland</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                City / Hub
              </label>
              <input
                type="text"
                value={locationCity}
                onChange={e => setLocationCity(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900/60 text-slate-100 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                placeholder="e.g. San Francisco / London / Bangalore"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Company Size
              </label>
              <select
                value={companySize}
                onChange={e => setCompanySize(e.target.value as any)}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900/60 text-slate-100 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              >
                <option value="Tech Giant (5000+)" className="bg-slate-900 text-white">Tech Giant (5000+ employees)</option>
                <option value="Enterprise (500-5000)" className="bg-slate-900 text-white">Enterprise (500-5000 employees)</option>
                <option value="Mid-size (50-500)" className="bg-slate-900 text-white">Mid-size (50-500 employees)</option>
                <option value="Startup (<50)" className="bg-slate-900 text-white">Early / Series A Startup (&lt;50 employees)</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Remote Preference
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(['Onsite', 'Hybrid', 'Remote'] as const).map(option => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setRemotePreference(option)}
                    className={`py-2.5 px-4 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      remotePreference === option
                        ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300 shadow-lg shadow-cyan-500/10'
                        : 'bg-slate-900/40 border-white/10 text-slate-400 hover:bg-white/5'
                    }`}
                  >
                    <Laptop className="w-3.5 h-3.5" />
                    <span>{option}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Submit CTA */}
        <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Ensemble inference executes in &lt;300ms across 6 machine learning models.</span>
          </p>

          <button
            type="submit"
            disabled={isPredicting}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold text-base shadow-lg shadow-cyan-500/20 transition-all transform active:scale-98 flex items-center justify-center gap-3 cursor-pointer"
          >
            {isPredicting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Computing ML Models...</span>
              </>
            ) : (
              <>
                <Brain className="w-5 h-5" />
                <span>Predict Expected Salary Now</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
