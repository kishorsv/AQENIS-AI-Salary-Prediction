import React from 'react';
import { UserRole, UserProfile } from '../types';
import {
  BrainCircuit,
  TrendingUp,
  FileText,
  Github,
  Compass,
  BarChart3,
  MessageSquare,
  ShieldCheck,
  UserCheck,
  Moon,
  Sun,
  Sparkles,
  ChevronDown,
  DollarSign,
  Building2,
  Target,
  BookOpen,
  Users
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: UserProfile;
  setCurrentUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  onOpenProfile: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  currentUser,
  setCurrentUser,
  isDarkMode,
  setIsDarkMode,
  onOpenProfile
}) => {
  const [showRoleMenu, setShowRoleMenu] = React.useState(false);

  const roles: UserRole[] = [
    'Guest',
    'Registered User',
    'Premium User',
    'Career Mentor',
    'Recruiter',
    'Administrator'
  ];

  const handleRoleSelect = (role: UserRole) => {
    setCurrentUser(prev => ({ ...prev, role }));
    setShowRoleMenu(false);
  };

  const navItems = [
    { id: 'landing', label: 'Home', icon: Sparkles },
    { id: 'predictor', label: 'Salary Predictor', icon: BrainCircuit },
    { id: 'negotiation', label: 'Negotiation Coach', icon: DollarSign },
    { id: 'company', label: 'Company Intel', icon: Building2 },
    { id: 'skills', label: 'Skill Gap & Risk', icon: Target },
    { id: 'resume', label: 'Resume & Brand', icon: FileText },
    { id: 'learning', label: 'Learning & Certs', icon: BookOpen },
    { id: 'market', label: 'Global Market', icon: BarChart3 },
    { id: 'copilot', label: 'AI Copilot', icon: MessageSquare },
  ];

  if (currentUser.role === 'Recruiter' || currentUser.role === 'Administrator') {
    navItems.push({ id: 'recruiter', label: 'Recruiter Studio', icon: Users });
  }

  if (currentUser.role === 'Administrator') {
    navItems.push({ id: 'admin', label: 'Admin Panel', icon: ShieldCheck });
  }

  return (
    <header className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
      isDarkMode
        ? 'bg-[#0D1117]/80 border-white/5 text-[#E2E8F0] backdrop-blur-md'
        : 'bg-white/90 border-slate-200 text-slate-900 backdrop-blur-md'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('landing')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-tight text-white">
                  AQENIS <span className="text-cyan-400">AI</span>
                </span>
                <span className="px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold rounded-full">
                  94.2% ML CONFIDENCE
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold hidden sm:block">
                Enterprise Salary Predictor
              </p>
            </div>
          </div>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer ${
                    isActive
                      ? isDarkMode
                        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-lg shadow-cyan-500/10'
                        : 'bg-cyan-50 text-cyan-700 border border-cyan-200 shadow-sm'
                      : isDarkMode
                        ? 'text-slate-400 hover:text-white hover:bg-white/5'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {/* User Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  isDarkMode
                    ? 'bg-[#0D1117] border-white/10 text-slate-200 hover:bg-white/5'
                    : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>{currentUser.role}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {showRoleMenu && (
                <div className={`absolute right-0 mt-2 w-48 rounded-xl border shadow-xl py-1 z-50 transition-all ${
                  isDarkMode ? 'bg-[#0D1117] border-white/10 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
                }`}>
                  <div className="px-3 py-1.5 border-b border-white/5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Switch Role Demo
                  </div>
                  {roles.map(r => (
                    <button
                      key={r}
                      onClick={() => handleRoleSelect(r)}
                      className={`w-full text-left px-3 py-1.5 text-xs font-medium flex items-center justify-between hover:bg-cyan-500/10 cursor-pointer ${
                        currentUser.role === r ? 'text-cyan-400 font-bold' : ''
                      }`}
                    >
                      <span>{r}</span>
                      {currentUser.role === r && <Sparkles className="w-3 h-3 text-cyan-400" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dark / Light Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isDarkMode
                  ? 'bg-[#0D1117] border-white/10 text-amber-400 hover:bg-white/5'
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
              }`}
              title="Toggle Light/Dark Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Profile Avatar Button */}
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 p-1 pl-1 pr-3 rounded-full border border-white/10 bg-gradient-to-b from-slate-800 to-slate-900 hover:border-cyan-500/30 transition-all cursor-pointer"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 text-white font-bold text-xs flex items-center justify-center shadow-md">
                {currentUser.fullName.charAt(0) || 'K'}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-semibold text-white leading-none">{currentUser.fullName.split(' ')[0]}</p>
                <p className="text-[9px] text-slate-500 font-medium">Profile & Goals</p>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="md:hidden flex items-center overflow-x-auto space-x-1 py-2 no-scrollbar border-t border-slate-200/10">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : isDarkMode
                      ? 'text-slate-400 hover:bg-slate-800'
                      : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
