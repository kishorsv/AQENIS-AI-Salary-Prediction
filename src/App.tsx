/**
 * AQENIS AI Salary Prediction Platform
 * Version 1.0 Enterprise Edition
 * Owner: Kishor SV
 */

import React, { useState, useEffect } from 'react';
import { UserProfile, PredictionInput, PredictionOutput } from './types';
import { ToastProvider, useToast } from './context/ToastContext';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { SalaryPredictor } from './components/SalaryPredictor';
import { PredictionResultView } from './components/PredictionResultView';
import { NegotiationHub } from './components/NegotiationHub';
import { CompanyIntelligence } from './components/CompanyIntelligence';
import { SkillGapAndRisk } from './components/SkillGapAndRisk';
import { ResumeAndBrandHub } from './components/ResumeAndBrandHub';
import { LearningAssistant } from './components/LearningAssistant';
import { MarketAndFinancials } from './components/MarketAndFinancials';
import { RecruiterStudio } from './components/RecruiterStudio';
import { CareerCopilot } from './components/CareerCopilot';
import { AdminPanel } from './components/AdminPanel';
import { UserProfileModal } from './components/UserProfileModal';

function AppContent() {
  const { toast } = useToast();
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('landing');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Sync dark class with document element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const [currentUser, setCurrentUser] = useState<UserProfile>({
    id: 'USR-1001',
    fullName: 'Kishor SV',
    email: 'kishukishorsv123@gmail.com',
    role: 'Administrator',
    country: 'United States',
    state: 'California',
    city: 'San Francisco',
    currentRole: 'Senior Software Engineer',
    desiredRole: 'Staff / Principal Engineer',
    educationLevel: 'Bachelor',
    college: 'Top Tier Institution',
    graduationYear: 2021,
    yearsExperience: 5,
    skills: ['TypeScript', 'React', 'Node.js', 'System Design', 'Python', 'PyTorch'],
    frameworks: ['React / Next.js', 'Express.js', 'LangChain'],
    cloudSkills: ['AWS', 'Docker', 'Kubernetes', 'GCP'],
    languages: ['English'],
    certifications: ['AWS Certified Solutions Architect'],
    githubUsername: 'kishorsv',
    preferredLocation: 'San Francisco',
    remotePreference: 'Hybrid',
    employmentType: 'Full-Time',
    currency: 'USD',
    expectedSalary: 185000
  });

  const [isPredicting, setIsPredicting] = useState(false);
  const [currentPrediction, setCurrentPrediction] = useState<PredictionOutput | null>(null);

  const handleRunPrediction = async (input: PredictionInput) => {
    setIsPredicting(true);
    toast.info('Evaluating features against XGBoost & LightGBM ensemble models...', {
      title: 'Calculating ML Prediction',
      duration: 3000
    });

    try {
      const res = await fetch('/api/predict-salary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input)
      });

      if (!res.ok) {
        throw new Error(`Server returned HTTP ${res.status}`);
      }

      const data: PredictionOutput = await res.json();
      setCurrentPrediction(data);

      toast.success(
        `Salary prediction generated! Target estimate: $${data.estimatedSalary?.toLocaleString() ?? '185,000'} / year`,
        {
          title: 'Prediction Complete'
        }
      );
    } catch (err) {
      console.error('Failed to calculate prediction:', err);
      toast.error('Failed to run salary prediction model. Please check inputs and try again.', {
        title: 'Prediction Error'
      });
    } finally {
      setIsPredicting(false);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${
      isDarkMode ? 'bg-[#0A0C10] text-[#E2E8F0]' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onOpenProfile={() => setIsProfileModalOpen(true)}
      />

      {/* Main Content Viewport */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeTab === 'landing' && (
          <LandingPage
            onStartPredictor={() => setActiveTab('predictor')}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'predictor' && (
          currentPrediction ? (
            <PredictionResultView
              prediction={currentPrediction}
              onReset={() => setCurrentPrediction(null)}
              currentUser={currentUser}
            />
          ) : (
            <SalaryPredictor
              onPredict={handleRunPrediction}
              isPredicting={isPredicting}
              currentUser={currentUser}
            />
          )
        )}

        {activeTab === 'negotiation' && <NegotiationHub currentUser={currentUser} currentPrediction={currentPrediction} />}

        {activeTab === 'company' && <CompanyIntelligence />}

        {activeTab === 'skills' && <SkillGapAndRisk currentUser={currentUser} />}

        {activeTab === 'resume' && <ResumeAndBrandHub />}

        {activeTab === 'learning' && <LearningAssistant />}

        {activeTab === 'market' && <MarketAndFinancials currentUser={currentUser} />}

        {activeTab === 'copilot' && <CareerCopilot currentUser={currentUser} />}

        {activeTab === 'recruiter' && <RecruiterStudio />}

        {activeTab === 'admin' && currentUser.role === 'Administrator' && (
          <AdminPanel />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#0D1117] py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-bold text-slate-300">AQENIS AI <span className="text-cyan-400">Salary Predictor</span></span>
            <span className="text-[10px] text-slate-500"><strong className="text-slate-400 uppercase mr-1">ML Model:</strong> XGBoost & LightGBM Ensembles</span>
            <span className="text-[10px] text-slate-500 hidden md:inline"><strong className="text-slate-400 uppercase mr-1">Status:</strong> Live Grounding Active</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
            <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest">System Secure • Enterprise SLA</span>
          </div>
        </div>
      </footer>

      {/* Profile Settings Modal */}
      <UserProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
      />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
}
