import React, { useState, useEffect, useRef } from 'react';
import { UserRole, UserProfile } from '../types';
import {
  BrainCircuit,
  FileText,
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
  Users,
  Bell,
  Settings,
  Menu,
  X,
  MoreHorizontal,
  Home,
  User,
  Zap,
  Sliders,
  Check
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
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(3);

  const roleMenuRef = useRef<HTMLDivElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const notifMenuRef = useRef<HTMLDivElement>(null);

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

  // Primary Navigation Items
  const primaryNavItems = [
    { id: 'landing', label: 'Home', icon: Home },
    { id: 'predictor', label: 'Salary Predictor', icon: BrainCircuit },
    { id: 'negotiation', label: 'Negotiation Coach', icon: DollarSign },
    { id: 'company', label: 'Company Intel', icon: Building2 },
    { id: 'skills', label: 'Skill Gap & Risk', icon: Target },
    { id: 'resume', label: 'Resume & Brand', icon: FileText },
    { id: 'learning', label: 'Learning & Certs', icon: BookOpen },
  ];

  // Secondary Navigation Items (available under "More" or expanded view)
  const secondaryNavItems = [
    { id: 'market', label: 'Global Market', icon: BarChart3 },
    { id: 'copilot', label: 'AI Copilot', icon: MessageSquare },
  ];

  if (currentUser.role === 'Recruiter' || currentUser.role === 'Administrator') {
    secondaryNavItems.push({ id: 'recruiter', label: 'Recruiter Studio', icon: Users });
  }

  if (currentUser.role === 'Administrator') {
    secondaryNavItems.push({ id: 'admin', label: 'Admin Panel', icon: ShieldCheck });
  }

  const allNavItems = [...primaryNavItems, ...secondaryNavItems];

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (roleMenuRef.current && !roleMenuRef.current.contains(event.target as Node)) {
        setShowRoleMenu(false);
      }
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target as Node)) {
        setShowMoreMenu(false);
      }
      if (notifMenuRef.current && !notifMenuRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isSecondaryActive = secondaryNavItems.some(item => item.id === activeTab);

  return (
    <header className={`sticky top-0 z-50 border-b transition-all duration-300 font-['Inter',sans-serif] ${
      isDarkMode
        ? 'bg-[#090D14]/85 border-white/10 text-slate-100 backdrop-blur-xl shadow-2xl shadow-black/40'
        : 'bg-white/95 border-slate-200/80 text-slate-900 backdrop-blur-xl shadow-lg shadow-slate-200/50'
    }`}>
      {/* Background Subtle Ambient Light Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent pointer-events-none" />

      <div className="w-full mx-auto px-6 lg:px-10 2xl:px-16">
        <div className="flex items-center justify-between h-20 sm:h-[84px]">
          
          {/* ================= LEFT SECTION: Logo & Confidence Badge ================= */}
          <div className="flex items-center gap-5 shrink-0">
            {/* Logo + Brand Name */}
            <div 
              onClick={() => setActiveTab('landing')}
              className="flex items-center gap-3.5 cursor-pointer group py-2"
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-[0_0_20px_rgba(6,182,212,0.35)] group-hover:shadow-[0_0_28px_rgba(6,182,212,0.5)] group-hover:scale-[1.03] transition-all duration-250 ease-out border border-cyan-400/30">
                <BrainCircuit className="w-6 h-6 text-white group-hover:rotate-6 transition-transform duration-300" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-xl tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                    AQENIS
                  </span>
                  <span className="font-black text-xl text-cyan-400 drop-shadow-[0_0_12px_rgba(6,182,212,0.4)]">
                    AI
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-slate-400 font-bold -mt-0.5 hidden xl:inline-block">
                  ENTERPRISE SALARY PREDICTOR
                </span>
              </div>
            </div>

            {/* Confidence Badge (Required: padding 10px 18px, rounded-full, 20px gap from logo) */}
            <div className="hidden lg:flex items-center gap-2 px-[18px] py-[10px] rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-semibold tracking-wide shadow-[0_0_16px_rgba(6,182,212,0.15)] backdrop-blur-md hover:border-cyan-400/60 transition-all">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="font-bold text-white">94.2%</span>
              <span className="text-cyan-300/80 font-medium">ML Confidence</span>
            </div>
          </div>

          {/* ================= CENTER SECTION: Desktop Navigation ================= */}
          <nav className="hidden xl:flex items-center gap-8 2xl:gap-10">
            {primaryNavItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-2.5 min-h-[44px] px-4 py-2.5 rounded-[16px] text-[15px] font-medium tracking-[0.3px] leading-relaxed whitespace-nowrap transition-all duration-250 ease-out cursor-pointer group ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/40 shadow-[0_0_20px_rgba(0,255,255,0.2)] backdrop-blur-md scale-[1.02]'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 hover:-translate-y-[2px] hover:scale-[1.02] border border-transparent'
                  }`}
                >
                  <Icon className={`w-[20px] h-[20px] transition-all duration-250 ${
                    isActive 
                      ? 'text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]' 
                      : 'text-slate-400 group-hover:text-cyan-300 group-hover:scale-110'
                  }`} />
                  <span>{item.label}</span>

                  {/* Active Indicator Underline Glow */}
                  {isActive && (
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-6 h-[3px] bg-cyan-400 rounded-full shadow-[0_0_10px_#06b6d4]" />
                  )}
                </button>
              );
            })}

            {/* "More" Dropdown Menu for secondary items */}
            <div className="relative" ref={moreMenuRef}>
              <button
                onClick={() => setShowMoreMenu(!showMoreMenu)}
                className={`flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-[16px] text-[15px] font-medium tracking-[0.3px] leading-relaxed whitespace-nowrap transition-all duration-250 ease-out cursor-pointer ${
                  isSecondaryActive || showMoreMenu
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/40 shadow-[0_0_20px_rgba(0,255,255,0.2)]'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 hover:-translate-y-[2px]'
                }`}
              >
                <MoreHorizontal className="w-[20px] h-[20px] text-cyan-400" />
                <span>More</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showMoreMenu ? 'rotate-180' : ''}`} />
              </button>

              {/* Popover Dropdown */}
              {showMoreMenu && (
                <div className="absolute right-0 mt-3 w-60 rounded-2xl bg-[#0D1117] border border-white/10 shadow-2xl p-2 z-50 backdrop-blur-xl animate-fadeIn">
                  <div className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-white/10 mb-1">
                    Extended Modules
                  </div>
                  {secondaryNavItems.map(item => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setShowMoreMenu(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                          isActive
                            ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* ================= RIGHT SECTION: User Controls ================= */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">

            {/* Notifications Button */}
            <div className="relative" ref={notifMenuRef}>
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  if (unreadNotifications > 0) setUnreadNotifications(0);
                }}
                className="relative p-2.5 rounded-2xl border border-white/10 bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white transition-all hover:border-cyan-500/40 cursor-pointer hover:-translate-y-[2px]"
                title="Notifications & System Alerts"
              >
                <Bell className="w-5 h-5 text-slate-300" />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-cyan-500 text-slate-950 font-black text-[10px] flex items-center justify-center border-2 border-[#090D14] shadow-md animate-bounce">
                    {unreadNotifications}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 rounded-2xl bg-[#0D1117] border border-white/10 shadow-2xl p-4 z-50 backdrop-blur-xl space-y-3">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <Bell className="w-4 h-4 text-cyan-400" /> System Intelligence Alerts
                    </h4>
                    <span className="text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full">
                      Live
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-900/90 border border-cyan-500/20 space-y-1">
                      <div className="font-bold text-white flex items-center justify-between">
                        <span>Salary Benchmark Updated</span>
                        <span className="text-[10px] text-slate-500">2m ago</span>
                      </div>
                      <p className="text-slate-400">ML Engineers in SF tier experienced +4.2% compensation shift.</p>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-900/90 border border-white/5 space-y-1">
                      <div className="font-bold text-white flex items-center justify-between">
                        <span>New Offer Comparison</span>
                        <span className="text-[10px] text-slate-500">1h ago</span>
                      </div>
                      <p className="text-slate-400">Negotiation Coach saved offer strategy for Tier-1 Tech.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Role Switcher Demo Dropdown */}
            <div className="relative" ref={roleMenuRef}>
              <button
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-semibold border border-white/10 bg-slate-900/80 hover:bg-slate-800 text-slate-200 transition-all hover:border-cyan-500/40 cursor-pointer hover:-translate-y-[2px]"
              >
                <UserCheck className="w-4 h-4 text-cyan-400" />
                <span className="font-bold">{currentUser.role}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${showRoleMenu ? 'rotate-180' : ''}`} />
              </button>

              {showRoleMenu && (
                <div className="absolute right-0 mt-3 w-52 rounded-2xl border border-white/10 bg-[#0D1117] shadow-2xl py-2 z-50 backdrop-blur-xl">
                  <div className="px-3.5 py-1.5 border-b border-white/10 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Switch Active Persona
                  </div>
                  {roles.map(r => (
                    <button
                      key={r}
                      onClick={() => handleRoleSelect(r)}
                      className={`w-full text-left px-3.5 py-2 text-xs font-medium flex items-center justify-between hover:bg-cyan-500/15 cursor-pointer transition-colors ${
                        currentUser.role === r ? 'text-cyan-400 font-bold bg-cyan-500/10' : 'text-slate-300'
                      }`}
                    >
                      <span>{r}</span>
                      {currentUser.role === r && <Check className="w-3.5 h-3.5 text-cyan-400" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dark / Light Theme Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2.5 rounded-2xl border border-white/10 bg-slate-900/80 hover:bg-slate-800 text-amber-400 transition-all hover:border-amber-400/40 cursor-pointer hover:-translate-y-[2px]"
              title="Toggle Color Theme"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>

            {/* User Profile Avatar */}
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-3 p-1.5 pl-1.5 pr-4 rounded-full border border-white/10 bg-slate-900 hover:border-cyan-500/50 hover:bg-slate-800 transition-all cursor-pointer shadow-lg hover:-translate-y-[2px] group"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 text-slate-950 font-black text-sm flex items-center justify-center shadow-md border border-cyan-300/40 group-hover:scale-105 transition-transform">
                {currentUser.fullName ? currentUser.fullName.charAt(0) : 'K'}
              </div>
              <div className="text-left hidden md:block">
                <p className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors leading-none">
                  {currentUser.fullName ? currentUser.fullName.split(' ')[0] : 'Kishor'}
                </p>
                <p className="text-[10px] text-cyan-400 font-mono font-medium mt-0.5">
                  Pro Level
                </p>
              </div>
            </button>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2.5 rounded-2xl bg-slate-900 border border-white/10 text-slate-200 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6 text-cyan-400" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* ================= MOBILE SLIDE-IN NAVIGATION MENU ================= */}
      {isMobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[80px] bottom-0 bg-[#090D14]/95 backdrop-blur-2xl z-50 p-6 overflow-y-auto animate-fadeIn border-t border-white/10 space-y-6">
          
          {/* Persona Switcher Mobile */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-bold uppercase tracking-wider">Active Persona</span>
              <span className="text-cyan-400 font-bold">{currentUser.role}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {roles.map(r => (
                <button
                  key={r}
                  onClick={() => {
                    handleRoleSelect(r);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`py-2 px-3 rounded-xl text-xs font-bold text-left border transition-all ${
                    currentUser.role === r
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                      : 'bg-slate-900 text-slate-400 border-white/5'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Links Grid */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block px-2">
              Dashboard Navigation
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {allNavItems.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3.5 p-3.5 rounded-2xl text-sm font-semibold transition-all border text-left ${
                      isActive
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-lg shadow-cyan-500/10'
                        : 'bg-slate-900/60 text-slate-300 border-white/5 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
