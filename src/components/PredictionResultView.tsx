import React, { useState, useEffect } from 'react';
import { PredictionOutput, UserProfile } from '../types';
import { useToast } from '../context/ToastContext';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Cell,
  Legend,
  ComposedChart,
  Line,
  CartesianGrid,
  ReferenceLine,
  PieChart,
  Pie
} from 'recharts';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Award,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  BookOpen,
  ArrowRight,
  RefreshCw,
  Download,
  Share2,
  Layers,
  Briefcase,
  Sliders,
  Target,
  Brain,
  FileText,
  Loader2,
  Check,
  Activity,
  ArrowUpRight,
  LineChart as LineChartIcon,
  PieChart as PieChartIcon,
  Gift,
  Building2,
  Scale,
  Shield,
  Users,
  BarChart3,
  UserCheck,
  Globe2,
  History,
  Clock,
  Trash2,
  Search,
  Calendar,
  GraduationCap,
  Calculator,
  Copy,
  ExternalLink,
  X,
  Bell,
  Mail
} from 'lucide-react';

interface PredictionResultViewProps {
  prediction: PredictionOutput;
  onReset: () => void;
  currentUser: UserProfile;
}

export interface PredictionHistoryRecord {
  id: string;
  timestamp: string;
  formattedDate: string;
  desiredRole: string;
  yearsExperience: number;
  location: string;
  education: string;
  companyTier: string;
  skillsCount: number;
  estimatedSalary: number;
  minimumSalary: number;
  maximumSalary: number;
  confidenceScore: number;
  careerScore: number;
}

type EconomicScenario = 'balanced' | 'optimistic' | 'conservative';

const scenarioConfigs: Record<EconomicScenario, {
  id: EconomicScenario;
  label: string;
  badge: string;
  multiplier: number;
  description: string;
  assumptions: string[];
  colorTheme: string;
  bgClass: string;
  borderClass: string;
}> = {
  balanced: {
    id: 'balanced',
    label: 'Market-Balanced',
    badge: 'Baseline Equilibrium',
    multiplier: 1.0,
    description: 'Baseline macroeconomic growth, standard hiring velocity, and steady 3–5% tech market inflation.',
    assumptions: [
      'Stable inflation & central bank interest rates',
      'Normal corporate hiring velocity with standard equity grants',
      'Balanced talent demand and steady enterprise tech budgets'
    ],
    colorTheme: 'text-cyan-400',
    bgClass: 'bg-cyan-500/10 hover:bg-cyan-500/20',
    borderClass: 'border-cyan-500/30'
  },
  optimistic: {
    id: 'optimistic',
    label: 'Optimistic Expansion',
    badge: 'Bullish Tech Market',
    multiplier: 1.15,
    description: 'High tech sector capital growth (+15% upside), fierce talent poaching, and aggressive equity top-ups.',
    assumptions: [
      'Surging venture capital & enterprise AI deployment',
      'Accelerated promotion schedules and generous signing bonuses',
      'Bidding wars for specialized AI/cloud engineering talent'
    ],
    colorTheme: 'text-emerald-400',
    bgClass: 'bg-emerald-500/10 hover:bg-emerald-500/20',
    borderClass: 'border-emerald-500/30'
  },
  conservative: {
    id: 'conservative',
    label: 'Conservative / Defensive',
    badge: 'Market Tightening',
    multiplier: 0.88,
    description: 'Defensive corporate expenditure (-12% adjustment), cautious hiring cycles, and strict compensation band caps.',
    assumptions: [
      'Macroeconomic headwinds & disciplined enterprise cost management',
      'Muted equity refresher grants and strict variable bonus targets',
      'Higher premium placed on guaranteed base liquidity over perks'
    ],
    colorTheme: 'text-amber-400',
    bgClass: 'bg-amber-500/10 hover:bg-amber-500/20',
    borderClass: 'border-amber-500/30'
  }
};

export const PredictionResultView: React.FC<PredictionResultViewProps> = ({
  prediction,
  onReset,
  currentUser
}) => {
  const { toast } = useToast();
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [economicScenario, setEconomicScenario] = useState<EconomicScenario>('balanced');
  const [activeTab, setActiveTab] = useState<'overview' | 'comp' | 'peers' | 'history' | 'edu_roi' | 'trend' | 'models' | 'forecast' | 'skills' | 'roadmap'>('overview');
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [historySearchQuery, setHistorySearchQuery] = useState('');

  // Social Media Share Card State
  const [showShareModal, setShowShareModal] = useState(false);
  const [isCapturingCard, setIsCapturingCard] = useState(false);
  const [cardCopiedSuccess, setCardCopiedSuccess] = useState(false);
  const [textCopiedSuccess, setTextCopiedSuccess] = useState(false);
  const [linkCopiedSuccess, setLinkCopiedSuccess] = useState(false);

  // Salary Alert Modal State
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [alertTargetSalary, setAlertTargetSalary] = useState(() => Math.round(prediction.estimatedSalary * 1.15));
  const [alertEmail, setAlertEmail] = useState(currentUser?.email || 'dev@aqenis.ai');
  const [alertFrequency, setAlertFrequency] = useState<'weekly' | 'threshold' | 'monthly'>('threshold');
  const [alertSubmitted, setAlertSubmitted] = useState(false);

  // Education ROI Interactive State
  const [eduTuitionCost, setEduTuitionCost] = useState(6500);
  const [eduDurationMonths, setEduDurationMonths] = useState(6);
  const [eduExpectedBoostPct, setEduExpectedBoostPct] = useState(18);
  const [selectedPathway, setSelectedPathway] = useState<'cert' | 'masters' | 'bootcamp' | 'emba'>('cert');

  const HISTORY_STORAGE_KEY = 'ai_salary_prediction_history_v1';

  // Persistent Prediction History Log State
  const [historyList, setHistoryList] = useState<PredictionHistoryRecord[]>(() => {
    try {
      const stored = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse prediction history', e);
    }

    // Default Seed History if none saved yet
    const currentLoc = `${prediction.input.locationCity ? prediction.input.locationCity + ', ' : ''}${prediction.input.locationCountry || 'United States'}`;
    const now = new Date();

    const seed1: PredictionHistoryRecord = {
      id: `PRED-HIST-${Math.floor(Math.random() * 8999 + 1000)}`,
      timestamp: new Date(now.getTime() - 120 * 24 * 60 * 60 * 1000).toISOString(),
      formattedDate: new Date(now.getTime() - 120 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      desiredRole: prediction.input.desiredRole || 'Software Engineer',
      yearsExperience: Math.max(1, (prediction.input.yearsExperience || 5) - 2),
      location: currentLoc,
      education: 'Bachelor\'s Degree',
      companyTier: 'Mid-Market Enterprise',
      skillsCount: Math.max(3, (prediction.input.skills?.length || 5) - 3),
      estimatedSalary: Math.round(prediction.estimatedSalary * 0.81),
      minimumSalary: Math.round(prediction.minimumSalary * 0.81),
      maximumSalary: Math.round(prediction.maximumSalary * 0.81),
      confidenceScore: Math.max(70, prediction.confidenceScore - 5),
      careerScore: Math.max(60, prediction.careerScore - 10)
    };

    const seed2: PredictionHistoryRecord = {
      id: `PRED-HIST-${Math.floor(Math.random() * 8999 + 1000)}`,
      timestamp: new Date(now.getTime() - 45 * 24 * 60 * 60 * 1000).toISOString(),
      formattedDate: new Date(now.getTime() - 45 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      desiredRole: prediction.input.desiredRole || 'Senior Software Engineer',
      yearsExperience: Math.max(2, (prediction.input.yearsExperience || 5) - 1),
      location: currentLoc,
      education: prediction.input.education || 'Master\'s Degree',
      companyTier: 'High-Growth Unicorn',
      skillsCount: Math.max(4, (prediction.input.skills?.length || 5) - 1),
      estimatedSalary: Math.round(prediction.estimatedSalary * 0.92),
      minimumSalary: Math.round(prediction.minimumSalary * 0.92),
      maximumSalary: Math.round(prediction.maximumSalary * 0.92),
      confidenceScore: Math.max(75, prediction.confidenceScore - 2),
      careerScore: Math.max(70, prediction.careerScore - 4)
    };

    const currentRecord: PredictionHistoryRecord = {
      id: prediction.id,
      timestamp: now.toISOString(),
      formattedDate: now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      desiredRole: prediction.input.desiredRole || 'Senior Engineer / Tech Lead',
      yearsExperience: prediction.input.yearsExperience || 5,
      location: currentLoc,
      education: prediction.input.education || 'Master\'s Degree',
      companyTier: prediction.input.companyTier || 'Tier 1 Big Tech / FAANG',
      skillsCount: prediction.input.skills?.length || 6,
      estimatedSalary: prediction.estimatedSalary,
      minimumSalary: prediction.minimumSalary,
      maximumSalary: prediction.maximumSalary,
      confidenceScore: prediction.confidenceScore,
      careerScore: prediction.careerScore
    };

    const initial = [currentRecord, seed2, seed1];
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(initial));
    } catch (e) {}
    return initial;
  });

  // Sync current prediction into history list whenever prediction changes
  useEffect(() => {
    if (!prediction) return;
    setHistoryList(prev => {
      const exists = prev.some(item => item.id === prediction.id);
      if (exists) return prev;

      const currentLoc = `${prediction.input.locationCity ? prediction.input.locationCity + ', ' : ''}${prediction.input.locationCountry || 'United States'}`;
      const newRecord: PredictionHistoryRecord = {
        id: prediction.id,
        timestamp: new Date().toISOString(),
        formattedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        desiredRole: prediction.input.desiredRole || 'Software Engineering Professional',
        yearsExperience: prediction.input.yearsExperience || 5,
        location: currentLoc,
        education: prediction.input.education || 'Higher Education',
        companyTier: prediction.input.companyTier || 'Market Average',
        skillsCount: prediction.input.skills?.length || 0,
        estimatedSalary: prediction.estimatedSalary,
        minimumSalary: prediction.minimumSalary,
        maximumSalary: prediction.maximumSalary,
        confidenceScore: prediction.confidenceScore,
        careerScore: prediction.careerScore
      };

      const updated = [newRecord, ...prev];
      try {
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  }, [prediction]);

  const handleDeleteHistoryItem = (id: string) => {
    const updated = historyList.filter(item => item.id !== id);
    setHistoryList(updated);
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {}
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all prediction history records?')) {
      setHistoryList([]);
      try {
        localStorage.removeItem(HISTORY_STORAGE_KEY);
      } catch (e) {}
    }
  };

  const filteredHistory = historyList.filter(item => {
    const query = historySearchQuery.toLowerCase();
    return (
      item.desiredRole.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.companyTier.toLowerCase().includes(query) ||
      item.education.toLowerCase().includes(query) ||
      item.formattedDate.toLowerCase().includes(query) ||
      item.id.toLowerCase().includes(query)
    );
  });

  const currentScenario = scenarioConfigs[economicScenario];
  const scenarioMultiplier = currentScenario.multiplier;

  // Currency multiplier map relative to USD
  const currencyRates: Record<string, { symbol: string; rate: number }> = {
    USD: { symbol: '$', rate: 1.0 },
    EUR: { symbol: '€', rate: 0.92 },
    GBP: { symbol: '£', rate: 0.78 },
    INR: { symbol: '₹', rate: 83.5 },
    CAD: { symbol: 'CA$', rate: 1.36 },
    AUD: { symbol: 'A$', rate: 1.52 },
    SGD: { symbol: 'S$', rate: 1.34 },
    JPY: { symbol: '¥', rate: 155.0 },
    AED: { symbol: 'AED ', rate: 3.67 }
  };

  const currentRate = currencyRates[selectedCurrency] || currencyRates.USD;

  const formatSalary = (usdValue: number) => {
    const converted = Math.round(usdValue * currentRate.rate);
    return `${currentRate.symbol}${converted.toLocaleString()}`;
  };

  // Scenario-adjusted core estimates
  const baseEst = Math.round(prediction.estimatedSalary * scenarioMultiplier);
  const minEst = Math.round(prediction.minimumSalary * (economicScenario === 'optimistic' ? 1.12 : economicScenario === 'conservative' ? 0.85 : 1.0));
  const maxEst = Math.round(prediction.maximumSalary * (economicScenario === 'optimistic' ? 1.20 : economicScenario === 'conservative' ? 0.92 : 1.0));

  // Anonymous Peer Aggregated Market Benchmark Data
  const peerSampleSize = Math.floor(1420 + (prediction.id.charCodeAt(0) || 5) * 38);
  const peerRoleTitle = prediction.input.desiredRole || 'Software Engineering Professional';
  const peerCountry = prediction.input.locationCountry || 'United States';
  const peerExpYears = prediction.input.yearsExperience || 5;

  // Peer Percentile Salary Values (in USD)
  const peer10th = Math.round(baseEst * 0.68);
  const peer25th = Math.round(baseEst * 0.82);
  const peerMedian = Math.round(baseEst * 0.94); // 50th
  const peer75th = Math.round(baseEst * 1.15);
  const peer90th = Math.round(baseEst * 1.35);

  // User's Percentile Rank Interpolation
  let userPercentileRank = 50;
  if (baseEst <= peer10th) {
    userPercentileRank = Math.max(5, Math.round(10 * (baseEst / peer10th)));
  } else if (baseEst <= peer25th) {
    userPercentileRank = Math.round(10 + 15 * ((baseEst - peer10th) / (peer25th - peer10th)));
  } else if (baseEst <= peerMedian) {
    userPercentileRank = Math.round(25 + 25 * ((baseEst - peer25th) / (peerMedian - peer25th)));
  } else if (baseEst <= peer75th) {
    userPercentileRank = Math.round(50 + 25 * ((baseEst - peerMedian) / (peer75th - peerMedian)));
  } else if (baseEst <= peer90th) {
    userPercentileRank = Math.round(75 + 15 * ((baseEst - peer75th) / (peer90th - peer75th)));
  } else {
    userPercentileRank = Math.min(99, Math.round(90 + 9 * ((baseEst - peer90th) / (peer90th * 0.25))));
  }

  const salaryVsMedianUSD = baseEst - peerMedian;
  const salaryVsMedianPct = Math.round(((baseEst - peerMedian) / peerMedian) * 100);

  // Percentile Chart Data
  const percentileChartData = [
    { percentile: '10th Percentile', shortLabel: 'P10', label: 'Entry Bracket', salary: peer10th, converted: Math.round(peer10th * currentRate.rate), isUser: false },
    { percentile: '25th Percentile', shortLabel: 'P25', label: 'Lower Quartile', salary: peer25th, converted: Math.round(peer25th * currentRate.rate), isUser: false },
    { percentile: '50th Percentile', shortLabel: 'P50 (Median)', label: 'Peer Median', salary: peerMedian, converted: Math.round(peerMedian * currentRate.rate), isUser: false },
    { percentile: `Your Prediction (${userPercentileRank}th)`, shortLabel: `You (${userPercentileRank}th)`, label: 'Your Rank', salary: baseEst, converted: Math.round(baseEst * currentRate.rate), isUser: true },
    { percentile: '75th Percentile', shortLabel: 'P75', label: 'Upper Quartile', salary: peer75th, converted: Math.round(peer75th * currentRate.rate), isUser: false },
    { percentile: '90th Percentile', shortLabel: 'P90', label: 'Top 10% Tier', salary: peer90th, converted: Math.round(peer90th * currentRate.rate), isUser: false },
  ].sort((a, b) => a.salary - b.salary);

  // Peer Distribution Histogram / Density Brackets
  const peerDensityBins = [
    { bracket: `< ${formatSalary(peer10th)}`, count: Math.round(peerSampleSize * 0.10), label: 'Bottom 10%', isUserBracket: baseEst < peer10th },
    { bracket: `${formatSalary(peer10th)} - ${formatSalary(peer25th)}`, count: Math.round(peerSampleSize * 0.15), label: '10th–25th Pct', isUserBracket: baseEst >= peer10th && baseEst < peer25th },
    { bracket: `${formatSalary(peer25th)} - ${formatSalary(peerMedian)}`, count: Math.round(peerSampleSize * 0.25), label: '25th–50th Pct', isUserBracket: baseEst >= peer25th && baseEst < peerMedian },
    { bracket: `${formatSalary(peerMedian)} - ${formatSalary(peer75th)}`, count: Math.round(peerSampleSize * 0.25), label: '50th–75th Pct', isUserBracket: baseEst >= peerMedian && baseEst < peer75th },
    { bracket: `${formatSalary(peer75th)} - ${formatSalary(peer90th)}`, count: Math.round(peerSampleSize * 0.15), label: '75th–90th Pct', isUserBracket: baseEst >= peer75th && baseEst < peer90th },
    { bracket: `> ${formatSalary(peer90th)}`, count: Math.round(peerSampleSize * 0.10), label: 'Top 10% Tier', isUserBracket: baseEst >= peer90th },
  ];

  // Peer Company Tier Breakdown
  const peerCompanyTiers = [
    { tier: 'Big Tech / FAANG', medianSalary: Math.round(baseEst * 1.30), equityShare: '40% Equity', bonus: '15-25%', color: '#C084FC' },
    { tier: 'High-Growth Unicorns', medianSalary: Math.round(baseEst * 1.12), equityShare: '25% Options', bonus: '10-20%', color: '#22D3EE' },
    { tier: 'Enterprise / Fortune 500', medianSalary: Math.round(baseEst * 0.98), equityShare: '10% Stock', bonus: '10-15%', color: '#34D399' },
    { tier: 'Bootstrapped / Early Stage', medianSalary: Math.round(baseEst * 0.82), equityShare: 'High Options', bonus: '5-10%', color: '#FBBF24' },
  ];

  // Specific Industry Standards Overlay Data for the selected role
  const industryStandardsChartData = [
    {
      industry: 'Big Tech & FAANG Standard',
      shortName: 'Big Tech',
      salary: Math.round(baseEst * 1.30),
      converted: Math.round(baseEst * 1.30 * currentRate.rate),
      diffPct: Math.round(((Math.round(baseEst * 1.30) - baseEst) / baseEst) * 100),
      color: '#C084FC',
      isUser: false,
      badge: '+30% Top Tier',
      tier: 'L5/L6 Senior Tier'
    },
    {
      industry: 'Fintech & Quant Trading',
      shortName: 'Fintech',
      salary: Math.round(baseEst * 1.22),
      converted: Math.round(baseEst * 1.22 * currentRate.rate),
      diffPct: Math.round(((Math.round(baseEst * 1.22) - baseEst) / baseEst) * 100),
      color: '#38BDF8',
      isUser: false,
      badge: '+22% High Cash',
      tier: 'Capital Markets'
    },
    {
      industry: 'High-Growth AI & SaaS',
      shortName: 'AI & SaaS',
      salary: Math.round(baseEst * 1.10),
      converted: Math.round(baseEst * 1.10 * currentRate.rate),
      diffPct: Math.round(((Math.round(baseEst * 1.10) - baseEst) / baseEst) * 100),
      color: '#34D399',
      isUser: false,
      badge: '+10% Scale-Up',
      tier: 'Series C/D Unicorns'
    },
    {
      industry: `Your Predicted Target (${peerRoleTitle})`,
      shortName: 'Your Prediction',
      salary: baseEst,
      converted: Math.round(baseEst * currentRate.rate),
      diffPct: 0,
      color: '#06B6D4',
      isUser: true,
      badge: '★ Your Prediction',
      tier: 'ML Model Benchmark'
    },
    {
      industry: 'Global Enterprise Standard',
      shortName: 'Enterprise',
      salary: Math.round(baseEst * 0.98),
      converted: Math.round(baseEst * 0.98 * currentRate.rate),
      diffPct: Math.round(((Math.round(baseEst * 0.98) - baseEst) / baseEst) * 100),
      color: '#F59E0B',
      isUser: false,
      badge: '-2% Fortune 500',
      tier: 'Corporate IT'
    },
    {
      industry: 'Healthcare & Biotech',
      shortName: 'HealthTech',
      salary: Math.round(baseEst * 0.92),
      converted: Math.round(baseEst * 0.92 * currentRate.rate),
      diffPct: Math.round(((Math.round(baseEst * 0.92) - baseEst) / baseEst) * 100),
      color: '#EC4899',
      isUser: false,
      badge: '-8% Regulated',
      tier: 'Medical & Bio'
    },
    {
      industry: 'Agency & Consulting',
      shortName: 'Consulting',
      salary: Math.round(baseEst * 0.84),
      converted: Math.round(baseEst * 0.84 * currentRate.rate),
      diffPct: Math.round(((Math.round(baseEst * 0.84) - baseEst) / baseEst) * 100),
      color: '#94A3B8',
      isUser: false,
      badge: '-16% Services',
      tier: 'Client Services'
    },
  ].sort((a, b) => b.salary - a.salary);

  // Skill impact chart data
  const skillChartData = prediction.skillImpacts.map(s => ({
    name: s.skill,
    boost: s.salaryBoostPercent,
    status: s.status,
    value: Math.round(s.monetaryValue * scenarioMultiplier * currentRate.rate)
  }));

  // Forecast chart data formatted for Recharts
  const forecastChartData = prediction.futureSalaryForecast.map(f => ({
    timeframe: f.timeframe,
    Expected: Math.round(f.expectedSalary * scenarioMultiplier * currentRate.rate),
    Conservative: Math.round(f.conservativeSalary * scenarioMultiplier * currentRate.rate),
    Optimistic: Math.round(f.optimisticSalary * scenarioMultiplier * currentRate.rate),
    PromotionProb: f.promotionProbability
  }));

  // Total Compensation Breakdown Data
  const baseSalaryVal = Math.round((prediction.compensationBreakdown?.baseSalary ?? Math.round(prediction.estimatedSalary * 0.65)) * scenarioMultiplier);
  const rsuEquityVal = Math.round((prediction.compensationBreakdown?.rsuEquity ?? Math.round(prediction.estimatedSalary * 0.20)) * scenarioMultiplier);
  const annualBonusVal = Math.round((prediction.compensationBreakdown?.annualBonus ?? Math.round(prediction.estimatedSalary * 0.10)) * scenarioMultiplier);
  const perksVal = Math.round((prediction.compensationBreakdown?.signingBonusOrPerks ?? Math.round(prediction.estimatedSalary * 0.05)) * scenarioMultiplier);

  const totalCompSumUSD = baseSalaryVal + rsuEquityVal + annualBonusVal + perksVal;

  const totalCompComponents = [
    {
      name: 'Base Salary',
      usdAmount: baseSalaryVal,
      convertedAmount: Math.round(baseSalaryVal * currentRate.rate),
      percentage: Math.round((baseSalaryVal / totalCompSumUSD) * 100),
      color: '#22D3EE',
      icon: DollarSign,
      badgeBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
      description: 'Guaranteed base pay disbursed semi-monthly or monthly',
      details: 'Fixed salary band calibrated for your role seniority and location.'
    },
    {
      name: 'RSU & Equity',
      usdAmount: rsuEquityVal,
      convertedAmount: Math.round(rsuEquityVal * currentRate.rate),
      percentage: Math.round((rsuEquityVal / totalCompSumUSD) * 100),
      color: '#C084FC',
      icon: Sparkles,
      badgeBg: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      description: 'Annualized 4-year stock grant & equity vesting schedule',
      details: '1-year cliff followed by monthly/quarterly vesting increments.'
    },
    {
      name: 'Performance Bonus',
      usdAmount: annualBonusVal,
      convertedAmount: Math.round(annualBonusVal * currentRate.rate),
      percentage: Math.round((annualBonusVal / totalCompSumUSD) * 100),
      color: '#34D399',
      icon: Award,
      badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      description: 'Target annual cash bonus tied to company and individual OKRs',
      details: '100% target payout baseline with multiplier up to 130%.'
    },
    {
      name: 'Sign-on & Perks',
      usdAmount: perksVal,
      convertedAmount: Math.round(perksVal * currentRate.rate),
      percentage: Math.round((perksVal / totalCompSumUSD) * 100),
      color: '#FBBF24',
      icon: Zap,
      badgeBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      description: 'Signing bonus, health insurance, remote & learning stipends',
      details: 'Includes $2,000/yr home-office setup and wellness allowances.'
    }
  ];

  const historicalTrendData = [
    {
      year: '2022',
      yourSalary: Math.round(baseEst * 0.76 * currentRate.rate),
      marketAvg: Math.round(baseEst * 0.72 * currentRate.rate),
      top10Percentile: Math.round(baseEst * 0.90 * currentRate.rate),
      phase: 'Historical Benchmark'
    },
    {
      year: '2023',
      yourSalary: Math.round(baseEst * 0.83 * currentRate.rate),
      marketAvg: Math.round(baseEst * 0.78 * currentRate.rate),
      top10Percentile: Math.round(baseEst * 0.98 * currentRate.rate),
      phase: 'Historical Benchmark'
    },
    {
      year: '2024',
      yourSalary: Math.round(baseEst * 0.91 * currentRate.rate),
      marketAvg: Math.round(baseEst * 0.85 * currentRate.rate),
      top10Percentile: Math.round(baseEst * 1.08 * currentRate.rate),
      phase: 'Historical Benchmark'
    },
    {
      year: '2025 (Current)',
      yourSalary: Math.round(baseEst * currentRate.rate),
      marketAvg: Math.round(baseEst * 0.91 * currentRate.rate),
      top10Percentile: Math.round(baseEst * 1.18 * currentRate.rate),
      phase: 'AI Current Prediction'
    },
    {
      year: '2026 (+1 Yr)',
      yourSalary: Math.round(baseEst * 1.10 * currentRate.rate),
      marketAvg: Math.round(baseEst * 0.97 * currentRate.rate),
      top10Percentile: Math.round(baseEst * 1.28 * currentRate.rate),
      phase: '5-Year Trajectory'
    },
    {
      year: '2027 (+2 Yrs)',
      yourSalary: Math.round(baseEst * 1.20 * currentRate.rate),
      marketAvg: Math.round(baseEst * 1.03 * currentRate.rate),
      top10Percentile: Math.round(baseEst * 1.39 * currentRate.rate),
      phase: '5-Year Trajectory'
    },
    {
      year: '2028 (+3 Yrs)',
      yourSalary: Math.round(baseEst * 1.32 * currentRate.rate),
      marketAvg: Math.round(baseEst * 1.10 * currentRate.rate),
      top10Percentile: Math.round(baseEst * 1.51 * currentRate.rate),
      phase: '5-Year Trajectory'
    },
    {
      year: '2029 (+4 Yrs)',
      yourSalary: Math.round(baseEst * 1.45 * currentRate.rate),
      marketAvg: Math.round(baseEst * 1.17 * currentRate.rate),
      top10Percentile: Math.round(baseEst * 1.65 * currentRate.rate),
      phase: '5-Year Trajectory'
    },
    {
      year: '2030 (+5 Yrs)',
      yourSalary: Math.round(baseEst * 1.60 * currentRate.rate),
      marketAvg: Math.round(baseEst * 1.25 * currentRate.rate),
      top10Percentile: Math.round(baseEst * 1.80 * currentRate.rate),
      phase: '5-Year Trajectory'
    }
  ];

  // PDF Export Handlers
  const generateDirectPdfReport = () => {
    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      // Page Background
      pdf.setFillColor(13, 17, 23);
      pdf.rect(0, 0, 210, 297, 'F');
      
      // Header Banner
      pdf.setFillColor(30, 41, 59);
      pdf.rect(0, 0, 210, 32, 'F');

      pdf.setTextColor(34, 211, 238);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(16);
      pdf.text('AQENIS ENTERPRISE COMPENSATION REPORT', 15, 14);

      pdf.setTextColor(226, 232, 240);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(9);
      pdf.text(`Candidate: ${currentUser.name || 'Professional'} | Target Role: ${currentUser.desiredRole || 'Software Engineer'}`, 15, 22);
      pdf.text(`Report ID: ${prediction.id} | Generated: ${new Date().toLocaleDateString()}`, 15, 27);

      // Metric Summary Box
      pdf.setFillColor(15, 23, 42);
      pdf.roundedRect(15, 38, 180, 40, 3, 3, 'F');

      pdf.setTextColor(148, 163, 184);
      pdf.setFontSize(8);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`PREDICTED TARGET COMPENSATION — ${currentScenario.label.toUpperCase()} (${currentScenario.multiplier}x)`, 22, 46);

      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(22);
      pdf.text(`${formatSalary(baseEst)} / yr`, 22, 57);

      pdf.setTextColor(52, 211, 153);
      pdf.setFontSize(8);
      pdf.text(`Minimum: ${formatSalary(minEst)}`, 22, 65);
      pdf.setTextColor(192, 132, 252);
      pdf.text(`Max Ceiling: ${formatSalary(maxEst)}`, 75, 65);

      pdf.setTextColor(34, 211, 238);
      pdf.text(`Confidence Score: ${prediction.confidenceScore}%`, 130, 50);
      pdf.setTextColor(129, 140, 248);
      pdf.text(`Career Tier Score: ${prediction.careerScore}/100`, 130, 58);

      // AI Model Rationale
      pdf.setTextColor(34, 211, 238);
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.text('1. AI Model Consensus Explanation', 15, 87);

      pdf.setTextColor(203, 213, 225);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8);
      const splitText = pdf.splitTextToSize(prediction.explanationText || 'High statistical convergence across ensemble models.', 180);
      pdf.text(splitText, 15, 94);

      // 10-Year Salary Growth Trajectory Table
      let yPos = 120;
      pdf.setTextColor(34, 211, 238);
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.text('2. 10-Year Career Salary Growth Trajectory', 15, yPos);

      yPos += 7;
      pdf.setFillColor(30, 41, 59);
      pdf.rect(15, yPos, 180, 8, 'F');

      pdf.setTextColor(148, 163, 184);
      pdf.setFontSize(7);
      pdf.setFont('helvetica', 'bold');
      pdf.text('TIMEFRAME', 18, yPos + 5.5);
      pdf.text('EXPECTED TARGET', 55, yPos + 5.5);
      pdf.text('CONSERVATIVE', 95, yPos + 5.5);
      pdf.text('OPTIMISTIC', 135, yPos + 5.5);
      pdf.text('PROMOTION PROB.', 165, yPos + 5.5);

      yPos += 8;
      pdf.setFont('helvetica', 'normal');
      prediction.futureSalaryForecast.forEach((f, idx) => {
        if (idx % 2 === 0) {
          pdf.setFillColor(20, 29, 43);
          pdf.rect(15, yPos, 180, 7, 'F');
        }
        pdf.setTextColor(255, 255, 255);
        pdf.text(f.timeframe, 18, yPos + 4.8);
        pdf.text(formatSalary(f.expectedSalary), 55, yPos + 4.8);
        pdf.text(formatSalary(f.conservativeSalary), 95, yPos + 4.8);
        pdf.text(formatSalary(f.optimisticSalary), 135, yPos + 4.8);
        pdf.setTextColor(52, 211, 153);
        pdf.text(`${f.promotionProbability}%`, 165, yPos + 4.8);
        yPos += 7;
      });

      // Skill Financial Impact Summary
      yPos += 8;
      pdf.setTextColor(34, 211, 238);
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.text('3. Skill Financial Valuation & Impact', 15, yPos);

      yPos += 6;
      pdf.setTextColor(203, 213, 225);
      pdf.setFontSize(8);
      pdf.setFont('helvetica', 'normal');
      const topPossessed = prediction.skillImpacts.filter(s => s.status === 'possessed').slice(0, 4);
      topPossessed.forEach(s => {
        pdf.text(`• ${s.skill}: +${s.salaryBoostPercent}% salary boost (${formatSalary(s.monetaryValue)})`, 18, yPos);
        yPos += 5;
      });

      yPos += 2;
      const topMissing = prediction.missingSkills.slice(0, 3);
      if (topMissing.length > 0) {
        pdf.setTextColor(251, 191, 36);
        pdf.text(`Key Missing Skills for Next Salary Tier: ${topMissing.join(', ')}`, 18, yPos);
        yPos += 6;
      }

      // Total Compensation Package Breakdown
      yPos += 4;
      pdf.setTextColor(34, 211, 238);
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.text('4. Total Compensation Package Breakdown', 15, yPos);

      yPos += 6;
      pdf.setTextColor(203, 213, 225);
      pdf.setFontSize(8);
      pdf.setFont('helvetica', 'normal');
      totalCompComponents.forEach(c => {
        pdf.text(`• ${c.name}: ${formatSalary(c.usdAmount)} / yr (${c.percentage}%) — ${c.description}`, 18, yPos);
        yPos += 5;
      });

      // Peer Market Position & Percentile Benchmarks
      yPos += 2;
      pdf.setTextColor(34, 211, 238);
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.text('5. Peer Market Benchmarks & Percentile Rank', 15, yPos);

      yPos += 6;
      pdf.setTextColor(203, 213, 225);
      pdf.setFontSize(8);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`• Market Rank: ${userPercentileRank}th Percentile among ${peerSampleSize.toLocaleString()} peer profiles in ${peerCountry}`, 18, yPos);
      yPos += 5;
      pdf.text(`• Peer Median (50th Pct): ${formatSalary(peerMedian)} | Variance: ${salaryVsMedianUSD >= 0 ? '+' : ''}${formatSalary(salaryVsMedianUSD)} (${salaryVsMedianPct}%)`, 18, yPos);
      yPos += 5;
      pdf.text(`• Percentiles: 10th: ${formatSalary(peer10th)} | 25th: ${formatSalary(peer25th)} | 75th: ${formatSalary(peer75th)} | 90th: ${formatSalary(peer90th)}`, 18, yPos);
      yPos += 6;

      // Footer
      pdf.setTextColor(100, 116, 139);
      pdf.setFontSize(7);
      pdf.text('AQENIS AI Compensation Intelligence Platform — Confidential Executive Report', 15, 288);

      pdf.save(`AQENIS_Salary_Prediction_${prediction.id || 'Report'}.pdf`);
      setExportSuccess(true);
      toast.success('Executive salary report PDF downloaded successfully.', {
        title: 'Report Downloaded'
      });
      setTimeout(() => setExportSuccess(false), 4000);
    } catch (err) {
      console.error('PDF generation error:', err);
      toast.error('Failed to generate PDF report.', { title: 'Export Error' });
    }
  };

  const handleExportPDF = async () => {
    setIsExportingPdf(true);
    try {
      const reportElem = document.getElementById('salary-prediction-pdf-report');
      if (reportElem) {
        reportElem.style.display = 'block';
        const canvas = await html2canvas(reportElem, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: '#0D1117'
        });
        reportElem.style.display = 'none';

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`AQENIS_Salary_Prediction_${prediction.id || 'Report'}.pdf`);
        setExportSuccess(true);
        toast.success('Executive salary report PDF downloaded successfully.', {
          title: 'Report Downloaded'
        });
        setTimeout(() => setExportSuccess(false), 4000);
      } else {
        generateDirectPdfReport();
      }
    } catch (err) {
      console.warn('html2canvas canvas capture error, using direct PDF vector generator:', err);
      generateDirectPdfReport();
    } finally {
      setIsExportingPdf(false);
    }
  };

  // Social Media Share Handlers
  const getShareableTextSummary = () => {
    const role = prediction.input.desiredRole || 'AI / ML Engineer';
    const exp = prediction.input.yearsExperience || 5;
    const targetSalary = formatSalary(prediction.estimatedSalary);
    const growth5Yr = prediction.futureSalaryForecast && prediction.futureSalaryForecast[3]
      ? formatSalary(prediction.futureSalaryForecast[3].expectedSalary - prediction.estimatedSalary)
      : '$50,000+';
    const confScore = prediction.confidenceScore || 94;

    return `🚀 My ML Career Compensation Analysis on AQENIS AI:

💼 Role Target: ${role} (${exp} YOE)
💰 Predicted Salary Benchmark: ${targetSalary} / yr
📈 5-Year Target Growth: +${growth5Yr}
🧠 ML Ensemble Confidence: ${confScore}%

Analyze your AI career trajectory & salary valuation at https://aqenis.ai`;
  };

  const handleDownloadCardPng = async () => {
    setIsCapturingCard(true);
    try {
      const cardElem = document.getElementById('shareable-career-summary-card');
      if (!cardElem) return;

      const canvas = await html2canvas(cardElem, {
        scale: 3,
        useCORS: true,
        logging: false,
        backgroundColor: '#0B0F17'
      });

      const imgData = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = imgData;
      link.download = `AQENIS_Career_Insight_${(prediction.input.desiredRole || 'Card').replace(/[^a-zA-Z0-9]/g, '_')}.png`;
      link.click();
      toast.success('High-resolution social summary card downloaded.', { title: 'Card Saved' });
    } catch (err) {
      console.error('Failed to capture card image:', err);
      toast.error('Could not render image card.', { title: 'Capture Error' });
    } finally {
      setIsCapturingCard(false);
    }
  };

  const handleCopyCardImage = async () => {
    setIsCapturingCard(true);
    try {
      const cardElem = document.getElementById('shareable-career-summary-card');
      if (!cardElem) return;

      const canvas = await html2canvas(cardElem, {
        scale: 2.5,
        useCORS: true,
        logging: false,
        backgroundColor: '#0B0F17'
      });

      canvas.toBlob(async (blob) => {
        if (blob && navigator.clipboard && window.ClipboardItem) {
          try {
            await navigator.clipboard.write([
              new ClipboardItem({ 'image/png': blob })
            ]);
            setCardCopiedSuccess(true);
            toast.success('Summary card image copied to clipboard!', { title: 'Copied to Clipboard' });
            setTimeout(() => setCardCopiedSuccess(false), 3000);
          } catch (e) {
            console.warn('Clipboard image write failed, downloading image instead', e);
            handleDownloadCardPng();
          }
        } else {
          handleDownloadCardPng();
        }
      }, 'image/png');
    } catch (err) {
      console.error('Error copying card image:', err);
    } finally {
      setIsCapturingCard(false);
    }
  };

  const handleCopyShareText = async () => {
    try {
      await navigator.clipboard.writeText(getShareableTextSummary());
      setTextCopiedSuccess(true);
      toast.info('Shareable career summary text copied to clipboard.', { title: 'Text Copied' });
      setTimeout(() => setTextCopiedSuccess(false), 3000);
    } catch (e) {
      console.error('Copy text failed:', e);
    }
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href || 'https://aqenis.ai');
      setLinkCopiedSuccess(true);
      toast.info('Direct app link copied to clipboard.', { title: 'Link Copied' });
      setTimeout(() => setLinkCopiedSuccess(false), 3000);
    } catch (e) {
      console.error('Copy link failed:', e);
    }
  };


  const handleShareTwitter = () => {
    const text = encodeURIComponent(getShareableTextSummary());
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank', 'width=600,height=400');
  };

  const handleShareLinkedIn = () => {
    const url = encodeURIComponent(window.location.href || 'https://aqenis.ai');
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'width=600,height=500');
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner & Main Predicted Value Card */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 sm:p-10 text-white border border-white/5 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-white/5 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold mb-3">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Enterprise AI Model Consensus Reached</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Predicted Expected <span className="text-cyan-400">Salary Target</span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Based on your exact tech stack, experience level, location, and 420K+ market data points.
            </p>
          </div>

          {/* Top Right Actions: Currency Switcher & Export to PDF */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-white/10 backdrop-blur">
              <span className="text-xs font-semibold text-slate-400 px-2">Currency:</span>
              {Object.keys(currencyRates).slice(0, 5).map(curr => (
                <button
                  key={curr}
                  onClick={() => setSelectedCurrency(curr)}
                  className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedCurrency === curr
                      ? 'bg-cyan-500 text-slate-950 font-extrabold shadow-md shadow-cyan-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>

            <button
              onClick={handleExportPDF}
              disabled={isExportingPdf}
              className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all border shadow-lg cursor-pointer flex items-center gap-2 shrink-0 ${
                exportSuccess
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 border-cyan-400/30'
              }`}
              title="Download structured PDF report of your salary prediction and market analysis"
            >
              {isExportingPdf ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Generating Report...</span>
                </>
              ) : exportSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>Report Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-slate-950" />
                  <span>Download Report</span>
                </>
              )}
            </button>

            <button
              onClick={() => setShowShareModal(true)}
              className="px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all bg-slate-900 hover:bg-slate-800 text-cyan-400 border border-cyan-500/30 hover:border-cyan-400/60 shadow-lg shadow-cyan-500/5 cursor-pointer flex items-center gap-2 shrink-0"
              title="Generate a clean, shareable social media summary card of your career insights"
            >
              <Share2 className="w-4 h-4 text-cyan-400" />
              <span>Share Insights Card</span>
            </button>

            <button
              onClick={() => {
                setAlertSubmitted(false);
                setShowAlertModal(true);
              }}
              className="px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:border-amber-400/60 shadow-lg shadow-amber-500/5 cursor-pointer flex items-center gap-2 shrink-0"
              title="Define target compensation threshold and get notified when market benchmarks cross it"
            >
              <Bell className="w-4 h-4 text-amber-400 animate-bounce" />
              <span>Set Salary Alert</span>
            </button>
          </div>
        </div>

        {/* Interactive Economic Scenario Assumption Selector */}
        <div className="relative z-10 pt-6">
          <div className="bg-slate-900/80 p-4 sm:p-5 rounded-2xl border border-white/10 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">Economic Scenario Assumptions Engine</span>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${currentScenario.bgClass} ${currentScenario.colorTheme} ${currentScenario.borderClass}`}>
                  {currentScenario.badge}
                </span>
              </div>
              <span className="text-[11px] text-slate-400">
                Select macro economic assumptions to adjust predictions:
              </span>
            </div>

            {/* Scenario Option Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(['conservative', 'balanced', 'optimistic'] as EconomicScenario[]).map(scenKey => {
                const sc = scenarioConfigs[scenKey];
                const isActive = economicScenario === scenKey;
                const Icon = sc.id === 'optimistic' ? TrendingUp : sc.id === 'conservative' ? Shield : Scale;

                return (
                  <button
                    key={sc.id}
                    onClick={() => setEconomicScenario(sc.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                      isActive
                        ? `${sc.bgClass} ${sc.borderClass} ring-1 ring-white/20 shadow-lg shadow-black/40`
                        : 'bg-slate-950/40 border-white/5 hover:border-white/20 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className={`font-bold text-xs flex items-center gap-1.5 ${isActive ? sc.colorTheme : 'text-slate-300'}`}>
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        {sc.label}
                      </span>
                      <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded border ${
                        sc.multiplier > 1.0
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          : sc.multiplier < 1.0
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                          : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                      }`}>
                        {sc.multiplier > 1.0 ? `+${Math.round((sc.multiplier - 1) * 100)}% Upside` : sc.multiplier < 1.0 ? `${Math.round((sc.multiplier - 1) * 100)}% Tightening` : '1.0x Baseline'}
                      </span>
                    </div>
                    <p className="text-[11px] leading-tight text-slate-400">
                      {sc.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Scenario Key Assumptions Pill */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-300 border-t border-white/5">
              <span className="font-bold text-slate-400 shrink-0 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" /> Active Scenario Model Factors:
              </span>
              {currentScenario.assumptions.map((asm, idx) => (
                <span key={idx} className="bg-slate-800/80 px-2 py-0.5 rounded-md border border-white/5 text-slate-300 text-[10px]">
                  • {asm}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Big Numbers Grid */}
        <div className="relative z-10 pt-6 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Target Market Compensation
              </p>
              <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${currentScenario.bgClass} ${currentScenario.colorTheme} ${currentScenario.borderClass}`}>
                {currentScenario.label} ({currentScenario.multiplier}x)
              </span>
            </div>
            <div className="text-4xl sm:text-6xl font-black text-white my-2 tracking-tight">
              {formatSalary(baseEst)}
              <span className="text-base font-normal text-slate-400 ml-2">/ year</span>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold text-slate-300 mt-2">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Min: {formatSalary(minEst)}
              </span>
              <span>—</span>
              <span className="px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/20">
                Max Ceiling: {formatSalary(maxEst)}
              </span>
            </div>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Confidence Score</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              </p>
              <div className="text-3xl font-extrabold text-cyan-400 my-1">
                {prediction.confidenceScore}%
              </div>
            </div>
            <p className="text-[11px] text-slate-500">
              High statistical convergence across 6 ensemble models.
            </p>
          </div>

          <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-6 border border-white/10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Career Score</span>
                <Award className="w-3.5 h-3.5 text-purple-400" />
              </p>
              <div className="text-3xl font-extrabold text-indigo-400 my-1">
                {prediction.careerScore} / 100
              </div>
            </div>
            <p className="text-[11px] text-slate-500">
              Top 15th percentile for your current experience tier.
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-6 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-all border border-white/10 cursor-pointer shadow-md"
            >
              <RefreshCw className="w-3.5 h-3.5 text-cyan-400" /> Recalculate Profile
            </button>

            <button
              onClick={handleExportPDF}
              disabled={isExportingPdf}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all border shadow-lg cursor-pointer ${
                exportSuccess
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 border-cyan-400/30'
              }`}
              title="Export Executive Salary Prediction & 10-Year Trajectory Analysis to PDF"
            >
              {isExportingPdf ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Generating PDF Report...</span>
                </>
              ) : exportSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>PDF Downloaded!</span>
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4 text-slate-950" />
                  <span>Export Executive PDF Report</span>
                </>
              )}
            </button>
          </div>

          <span className="text-xs text-slate-500 font-mono">
            Report Ref: <code className="text-cyan-400">{prediction.id}</code>
          </span>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-white/5 space-x-2 overflow-x-auto no-scrollbar">
        {[
          { id: 'overview', label: 'AI Explanation & Insights', icon: Sparkles },
          { id: 'comp', label: 'Total Comp Breakdown', icon: PieChartIcon },
          { id: 'peers', label: 'Compare against Peers', icon: Users },
          { id: 'history', label: 'Prediction History Log', icon: History },
          { id: 'edu_roi', label: 'Education & Cert ROI', icon: GraduationCap },
          { id: 'trend', label: 'Historical & Market Trend', icon: Activity },
          { id: 'models', label: '6 ML Models Breakdown', icon: Layers },
          { id: 'forecast', label: '10-Year Salary Growth', icon: TrendingUp },
          { id: 'skills', label: 'Skill Financial Impact', icon: Zap },
          { id: 'roadmap', label: 'Career Growth Plan', icon: Target },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-3 border-b-2 font-bold text-sm transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-500 hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: AI Explanation & Insights */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center gap-3 text-slate-100">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 font-bold">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">Transparent AI Explanation</h3>
                <p className="text-xs text-slate-400">
                  Why this exact prediction was generated
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 leading-relaxed text-sm text-slate-300">
              {prediction.explanationText}
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-sm text-white uppercase tracking-wider">
                Primary Impact Factors
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase mb-1">
                    <CheckCircle2 className="w-4 h-4" /> High Positive Driver
                  </div>
                  <p className="text-xs text-slate-300">
                    High market demand for specialized tech skills ({prediction.skillImpacts.filter(s => s.status === 'possessed').map(s => s.skill).slice(0, 3).join(', ')}) adds a strong compensation baseline.
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-amber-500/20 bg-amber-500/5">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase mb-1">
                    <AlertCircle className="w-4 h-4" /> Next Growth Opportunity
                  </div>
                  <p className="text-xs text-slate-300">
                    Acquiring top missing skills like <strong className="text-amber-300">{prediction.missingSkills.slice(0, 2).join(' and ')}</strong> could unlock an extra +15% salary expansion.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Historical Trend Preview Card */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-cyan-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-sm text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" /> Historical & 5-Year Market Comparison Chart
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Compare your predicted salary trajectory against historical 2022–2024 benchmarks and 5-year industry averages.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('trend')}
                className="px-4 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5"
              >
                <span>View Trend Chart</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Total Compensation Breakdown Preview Card */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-purple-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-sm text-white flex items-center gap-2">
                  <PieChartIcon className="w-4 h-4 text-purple-400" /> Total Compensation Package Breakdown
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Interactive pie chart breakdown of Base Pay ({formatSalary(baseSalaryVal)}), Equity/RSUs ({formatSalary(rsuEquityVal)}), and Target Bonus ({formatSalary(annualBonusVal)}).
                </p>
              </div>
              <button
                onClick={() => setActiveTab('comp')}
                className="px-4 py-2 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5"
              >
                <span>View Pie Chart</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Peer Comparison Preview Card */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-sm text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-400" /> Peer Market Position ({userPercentileRank}th Percentile)
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  You are in the <strong className="text-emerald-300 font-bold">{userPercentileRank}th percentile</strong> relative to <strong className="text-white">{peerSampleSize.toLocaleString()} peer profiles</strong> in {peerCountry}.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('peers')}
                className="px-4 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5"
              >
                <span>Compare Against Peers</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 shadow-2xl space-y-4">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Target className="w-4 h-4 text-cyan-400" />
                Readiness Diagnostics
              </h3>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-slate-300">Interview Readiness Score</span>
                    <span className="text-cyan-400">{prediction.interviewReadinessScore}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${prediction.interviewReadinessScore}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-slate-300">Target Role Job Match</span>
                    <span className="text-blue-400">{prediction.jobMatchScore}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${prediction.jobMatchScore}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-slate-300">Resume Quality Score</span>
                    <span className="text-emerald-400">{prediction.resumeScore || 82}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${prediction.resumeScore || 82}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Total Compensation Package Breakdown */}
      {activeTab === 'comp' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-8 animate-fadeIn">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold mb-2">
                <PieChartIcon className="w-3.5 h-3.5 text-cyan-400" />
                <span>Executive Compensation Structure</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Total Compensation Structure & Distribution
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Comprehensive breakdown including Base Pay, 4-Year RSU/Equity Grants, Annual Target Bonus, and Stipends.
              </p>
            </div>

            <div className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-2xl border border-white/10">
              <div className="text-right">
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Annual Total Target Comp</div>
                <div className="text-xl font-black text-cyan-400">{formatSalary(totalCompSumUSD)}</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 font-bold">
                <DollarSign className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Pie Chart Card */}
            <div className="lg:col-span-5 bg-slate-900/50 p-6 rounded-2xl border border-white/5 flex flex-col items-center justify-center relative">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 self-start">
                Package Component Distribution
              </h4>

              <div className="h-72 w-full relative flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={totalCompComponents}
                      cx="50%"
                      cy="50%"
                      innerRadius={72}
                      outerRadius={112}
                      paddingAngle={5}
                      dataKey="convertedAmount"
                      nameKey="name"
                    >
                      {totalCompComponents.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="#0D1117" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-[#0d1117] border border-slate-700 p-3.5 rounded-xl shadow-2xl space-y-1.5 text-xs">
                              <div className="font-bold text-white flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: data.color }} />
                                <span>{data.name}</span>
                              </div>
                              <p className="text-cyan-400 font-black text-sm">
                                {formatSalary(data.usdAmount)} ({data.percentage}%)
                              </p>
                              <p className="text-slate-400 text-[11px]">{data.description}</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>

                {/* Donut Center Label */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Total Package</span>
                  <span className="text-lg font-black text-white my-0.5">{formatSalary(totalCompSumUSD)}</span>
                  <span className="text-[10px] text-cyan-400 font-bold">100% Target</span>
                </div>
              </div>

              {/* Legend Badges */}
              <div className="grid grid-cols-2 gap-2 w-full pt-4 border-t border-white/5 text-xs">
                {totalCompComponents.map(item => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-slate-300 font-medium truncate">{item.name}</span>
                    <span className="text-slate-500 font-bold ml-auto">{item.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Component Cards */}
            <div className="lg:col-span-7 space-y-4">
              {totalCompComponents.map((comp) => {
                const Icon = comp.icon;
                return (
                  <div
                    key={comp.name}
                    className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-cyan-500/30 transition-all space-y-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-bold"
                          style={{ backgroundColor: `${comp.color}20`, color: comp.color }}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-white">{comp.name}</h4>
                          <p className="text-xs text-slate-400">{comp.description}</p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-lg font-black text-white">
                          {formatSalary(comp.usdAmount)}
                        </div>
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${comp.badgeBg}`}>
                          {comp.percentage}% of Total
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${comp.percentage}%`, backgroundColor: comp.color }}
                      />
                    </div>

                    <p className="text-[11px] text-slate-400 italic bg-slate-950/40 p-2 rounded-lg border border-white/5">
                      {comp.details}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4-Year Stock Vesting & Offer Negotiation Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
            <div className="p-5 rounded-2xl bg-slate-900/50 border border-purple-500/20 space-y-2">
              <h4 className="font-bold text-sm text-purple-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> 4-Year Equity Vesting Schedule
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Total 4-Year RSU Grant Value: <strong className="text-purple-300 font-bold">{formatSalary(rsuEquityVal * 4)}</strong>. Vesting follows a standard 25% 1-year cliff, followed by 6.25% quarterly vesting over 36 months.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/50 border border-cyan-500/20 space-y-2">
              <h4 className="font-bold text-sm text-cyan-400 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-cyan-400" /> Offer Negotiation Strategy
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                When evaluating competing offers, target negotiating base salary first (highest liquidity), followed by initial RSU grant size to maximize long-term wealth accumulation.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Compare Against Peers */}
      {activeTab === 'peers' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-8 animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold mb-2">
                <Users className="w-3.5 h-3.5 text-cyan-400" />
                <span>Anonymous Market Peer Benchmarking</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Peer Salary Distribution & Percentile Position
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Comparing your predicted target of <strong className="text-cyan-400 font-bold">{formatSalary(baseEst)}</strong> against <strong className="text-white">{peerSampleSize.toLocaleString()} verified profiles</strong> for <span className="text-slate-200 font-semibold">{peerRoleTitle}</span> in <span className="text-slate-200 font-semibold">{peerCountry}</span> ({peerExpYears} YOE).
              </p>
            </div>

            <div className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-2xl border border-white/10 shrink-0">
              <div className="text-right">
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Your Percentile Position</div>
                <div className="text-xl font-black text-cyan-400">{userPercentileRank}th Percentile</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 font-bold">
                <UserCheck className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Top 3 KPI Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Percentile Rank */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-cyan-500/30 space-y-2 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Market Percentile</span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  Top {Math.max(1, 100 - userPercentileRank)}% Tier
                </span>
              </div>
              <div className="text-3xl font-black text-white">
                {userPercentileRank}<span className="text-lg font-normal text-cyan-400">th</span> Percentile
              </div>
              <p className="text-xs text-slate-400">
                Outperforming <strong className="text-slate-200">{userPercentileRank}%</strong> of market peers in {peerCountry}.
              </p>
            </div>

            {/* Card 2: Variance vs Peer Median */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-emerald-500/30 space-y-2 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">vs. Market Median</span>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                  salaryVsMedianUSD >= 0 ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                }`}>
                  {salaryVsMedianPct >= 0 ? `+${salaryVsMedianPct}% Above` : `${salaryVsMedianPct}% Below`}
                </span>
              </div>
              <div className="text-3xl font-black text-emerald-400">
                {salaryVsMedianUSD >= 0 ? '+' : ''}{formatSalary(salaryVsMedianUSD)}
              </div>
              <p className="text-xs text-slate-400">
                Market median (50th Pct): <strong className="text-slate-200">{formatSalary(peerMedian)}</strong>.
              </p>
            </div>

            {/* Card 3: Peer Cohort Sample Size */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-purple-500/30 space-y-2 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Peer Sample Size</span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1">
                  <Globe2 className="w-3 h-3" /> Verified Data
                </span>
              </div>
              <div className="text-3xl font-black text-purple-300">
                {peerSampleSize.toLocaleString()} <span className="text-sm font-normal text-slate-400">peers</span>
              </div>
              <p className="text-xs text-slate-400">
                Aggregated from recent hiring offers & benchmark records.
              </p>
            </div>
          </div>

          {/* Main Percentile Bar Chart & Distribution Curve */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Percentile Ranking Bar Chart Card */}
            <div className="lg:col-span-7 bg-slate-900/50 p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-white flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-cyan-400" />
                    Market Percentile Distribution Curve
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Your predicted salary pinpointed against key market percentiles
                  </p>
                </div>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-800 px-2.5 py-1 rounded-lg border border-white/5">
                  10th to 90th Percentile Range
                </span>
              </div>

              <div className="h-72 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={percentileChartData} margin={{ top: 20, right: 20, left: 0, bottom: 25 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                    <XAxis
                      dataKey="shortLabel"
                      stroke="#64748B"
                      fontSize={11}
                      tickLine={false}
                      dy={8}
                    />
                    <YAxis
                      stroke="#64748B"
                      fontSize={11}
                      tickFormatter={(v) => formatSalary(v / currentRate.rate).replace(/\.00$/, '')}
                      tickLine={false}
                    />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-[#0D1117] border border-cyan-500/40 p-3 rounded-xl shadow-2xl space-y-1 text-xs">
                              <div className="font-bold text-white flex items-center gap-1.5">
                                <span className={`w-2 h-2 rounded-full ${data.isUser ? 'bg-cyan-400 animate-pulse' : 'bg-slate-500'}`} />
                                <span>{data.percentile} ({data.label})</span>
                              </div>
                              <p className="text-cyan-400 font-black text-sm">
                                {formatSalary(data.salary)} / year
                              </p>
                              {data.isUser && (
                                <p className="text-emerald-400 text-[10px] font-bold">
                                  ★ Your Predicted Compensation Pinpoint
                                </p>
                              )}
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="salary" radius={[6, 6, 0, 0]}>
                      {percentileChartData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.isUser ? '#06B6D4' : '#1E293B'}
                          stroke={entry.isUser ? '#22D3EE' : '#334155'}
                          strokeWidth={entry.isUser ? 2 : 1}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-200 flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />
                <span>
                  <strong>Percentile Insight:</strong> You are currently positioned at the <strong className="text-white">{userPercentileRank}th percentile</strong> ({formatSalary(baseEst)}). To reach the top 90th percentile ({formatSalary(peer90th)}), focus on high-impact domain skills and negotiation strategy.
                </span>
              </div>
            </div>

            {/* Peer Density Distribution Histogram */}
            <div className="lg:col-span-5 bg-slate-900/50 p-6 rounded-2xl border border-white/5 space-y-4">
              <div>
                <h4 className="font-bold text-sm text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-400" />
                  Peer Population Density Brackets
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Distribution of {peerSampleSize.toLocaleString()} peer profiles across pay bands
                </p>
              </div>

              <div className="space-y-3">
                {peerDensityBins.map((bin) => {
                  const pctShare = Math.round((bin.count / peerSampleSize) * 100);
                  return (
                    <div
                      key={bin.bracket}
                      className={`p-3 rounded-xl border transition-all ${
                        bin.isUserBracket
                          ? 'bg-cyan-500/10 border-cyan-500/40 ring-1 ring-cyan-500/30'
                          : 'bg-slate-950/40 border-white/5'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-bold text-white flex items-center gap-1.5">
                          {bin.bracket}
                          {bin.isUserBracket && (
                            <span className="text-[10px] bg-cyan-500 text-slate-950 font-black px-1.5 py-0.2 rounded uppercase tracking-wider">
                              You Are Here
                            </span>
                          )}
                        </span>
                        <span className="text-slate-400 font-mono text-[11px]">
                          {bin.count} peers ({pctShare}%)
                        </span>
                      </div>

                      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            bin.isUserBracket ? 'bg-cyan-400' : 'bg-slate-600'
                          }`}
                          style={{ width: `${pctShare * 3.2}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Industry Standards Comparative Overlay Bar Chart */}
          <div className="bg-slate-900/50 p-6 rounded-2xl border border-cyan-500/20 space-y-6 pt-6 border-t border-white/5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 text-[11px] font-bold mb-1 border border-cyan-500/20">
                  <BarChart3 className="w-3.5 h-3.5" />
                  Comparative Industry Standards
                </div>
                <h4 className="font-bold text-lg text-white flex items-center gap-2">
                  Role Salary vs. Industry Standards Overlay
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Overlaying your predicted target (<strong className="text-cyan-400 font-bold">{formatSalary(baseEst)}</strong>) against specific industry benchmarks for <span className="text-slate-200 font-semibold">{peerRoleTitle}</span> ({peerExpYears} YOE in {peerCountry}).
                </p>
              </div>

              <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-white/10 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-xs font-bold text-slate-200">Dashed Line = Your Prediction Benchmark</span>
              </div>
            </div>

            {/* Recharts Bar Chart Overlay */}
            <div className="h-80 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={industryStandardsChartData} margin={{ top: 20, right: 30, left: 10, bottom: 25 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                  <XAxis
                    dataKey="shortName"
                    stroke="#64748B"
                    fontSize={11}
                    tickLine={false}
                    dy={8}
                  />
                  <YAxis
                    stroke="#64748B"
                    fontSize={11}
                    tickFormatter={(v) => formatSalary(v / currentRate.rate).replace(/\.00$/, '')}
                    tickLine={false}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-[#0D1117] border border-cyan-500/40 p-3.5 rounded-xl shadow-2xl space-y-1.5 text-xs max-w-xs">
                            <div className="font-bold text-white flex items-center justify-between gap-3">
                              <span className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: data.color }} />
                                {data.industry}
                              </span>
                              <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-white/10">
                                {data.tier}
                              </span>
                            </div>

                            <div className="text-lg font-black text-cyan-400">
                              {formatSalary(data.salary)} / yr
                            </div>

                            <div className="text-[11px] text-slate-300 flex items-center justify-between pt-1 border-t border-white/10">
                              <span>Variance vs Your Target:</span>
                              <strong className={data.diffPct >= 0 ? 'text-emerald-400' : 'text-amber-400'}>
                                {data.diffPct >= 0 ? `+${data.diffPct}%` : `${data.diffPct}%`} ({formatSalary(data.salary - baseEst)})
                              </strong>
                            </div>

                            {data.isUser && (
                              <p className="text-cyan-300 text-[10px] font-bold bg-cyan-500/20 p-1 rounded text-center">
                                ★ Your ML Model Predicted Benchmark
                              </p>
                            )}
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <ReferenceLine
                    y={baseEst * currentRate.rate}
                    stroke="#06B6D4"
                    strokeDasharray="4 4"
                    strokeWidth={2}
                    label={{
                      value: `Your Prediction: ${formatSalary(baseEst)}`,
                      fill: '#22D3EE',
                      fontSize: 11,
                      position: 'insideTopRight',
                      dy: -12
                    }}
                  />
                  <Bar dataKey="converted" radius={[6, 6, 0, 0]}>
                    {industryStandardsChartData.map((entry, index) => (
                      <Cell
                        key={`ind-cell-${index}`}
                        fill={entry.color}
                        stroke={entry.isUser ? '#22D3EE' : 'transparent'}
                        strokeWidth={entry.isUser ? 2 : 0}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Industry Breakdown Table / Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              {industryStandardsChartData.map((ind) => (
                <div
                  key={ind.industry}
                  className={`p-3.5 rounded-xl border transition-all space-y-1.5 ${
                    ind.isUser
                      ? 'bg-cyan-500/10 border-cyan-500/40 ring-1 ring-cyan-500/30'
                      : 'bg-slate-950/40 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white flex items-center gap-1.5 truncate">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: ind.color }} />
                      <span className="truncate">{ind.shortName}</span>
                    </span>
                    <span className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded border ${
                      ind.isUser
                        ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                        : ind.diffPct >= 0
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}>
                      {ind.badge}
                    </span>
                  </div>

                  <div className="text-base font-black text-white">
                    {formatSalary(ind.salary)}
                  </div>

                  <div className="text-[10px] text-slate-400 flex items-center justify-between font-mono">
                    <span>{ind.tier}</span>
                    {ind.diffPct !== 0 && (
                      <span className={ind.diffPct > 0 ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                        {ind.diffPct > 0 ? '+' : ''}{ind.diffPct}% vs target
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Company Tier Peer Benchmark Comparison Grid */}
          <div className="space-y-4 pt-4 border-t border-white/5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="font-bold text-base text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-cyan-400" />
                  Peer Benchmarks by Employer Tier
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  How peer compensation varies across Big Tech, Unicorns, Enterprise, and Startups
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {peerCompanyTiers.map((tier) => (
                <div
                  key={tier.tier}
                  className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3 hover:border-cyan-500/30 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300">{tier.tier}</span>
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: tier.color }} />
                  </div>

                  <div>
                    <div className="text-2xl font-black text-white">
                      {formatSalary(tier.medianSalary)}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">Estimated Tier Median</div>
                  </div>

                  <div className="pt-2 border-t border-white/5 space-y-1 text-xs">
                    <div className="flex justify-between text-slate-400">
                      <span>Target Equity:</span>
                      <strong className="text-slate-200">{tier.equityShare}</strong>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Bonus Range:</span>
                      <strong className="text-slate-200">{tier.bonus}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strategic Percentile Negotiation Guide */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-purple-500/20 space-y-3">
            <h4 className="font-bold text-sm text-purple-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              Strategic Career & Negotiation Recommendations
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300 leading-relaxed pt-1">
              <div className="p-3.5 rounded-xl bg-slate-950/50 border border-white/5 space-y-1">
                <strong className="text-cyan-400 font-bold block">1. If Target Offer &lt; Median ({formatSalary(peerMedian)})</strong>
                <p className="text-slate-400 text-[11px]">
                  Use our anonymized benchmark report during offer negotiation. Highlight your experience in {peerRoleTitle} and key skill certifications to push offer towards the 75th percentile.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/50 border border-white/5 space-y-1">
                <strong className="text-emerald-400 font-bold block">2. Target 75th Percentile ({formatSalary(peer75th)})</strong>
                <p className="text-slate-400 text-[11px]">
                  Candidates achieving the 75th percentile routinely demonstrate cross-functional leadership, cloud architecture expertise, and measurable business ROI in previous projects.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/50 border border-white/5 space-y-1">
                <strong className="text-purple-300 font-bold block">3. Top 10% Tier Strategies ({formatSalary(peer90th)})</strong>
                <p className="text-slate-400 text-[11px]">
                  Unlocking P90 compensation tiers relies on high equity grants at tier-1 technology firms or leading specialized AI / engineering domain initiatives.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Prediction History Log */}
      {activeTab === 'history' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold mb-2">
                <History className="w-3.5 h-3.5 text-cyan-400" />
                <span>Saved Parameters & Evaluation History</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Prediction History & Parameter Progression Log
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Track how updates to experience, target company tier, location, and technical skills influence your ML salary predictions over time.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter by role, location, tier..."
                  value={historySearchQuery}
                  onChange={(e) => setHistorySearchQuery(e.target.value)}
                  className="pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 w-48 sm:w-60"
                />
              </div>

              {historyList.length > 0 && (
                <button
                  onClick={handleClearHistory}
                  className="px-3 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  title="Clear all recorded prediction history"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear History</span>
                </button>
              )}
            </div>
          </div>

          {/* History KPI Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 space-y-1">
              <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Total Runs Tracked
              </span>
              <div className="text-2xl font-black text-white">
                {historyList.length} Simulations
              </div>
              <p className="text-xs text-slate-400">Stored in browser persistence</p>
            </div>

            <div className="p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 space-y-1">
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5" /> Peak Target Recorded
              </span>
              <div className="text-2xl font-black text-emerald-300">
                {formatSalary(Math.max(...(historyList.map(h => h.estimatedSalary).concat([baseEst]))))}
              </div>
              <p className="text-xs text-slate-400">Highest prediction benchmark</p>
            </div>

            <div className="p-4 rounded-2xl border border-purple-500/20 bg-purple-500/5 space-y-1">
              <span className="text-[11px] font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" /> Parameter Shift Delta
              </span>
              <div className="text-2xl font-black text-purple-300">
                {historyList.length > 1
                  ? `${((historyList[0].estimatedSalary - historyList[historyList.length - 1].estimatedSalary) >= 0 ? '+' : '')}${formatSalary(historyList[0].estimatedSalary - historyList[historyList.length - 1].estimatedSalary)}`
                  : 'Baseline Set'}
              </div>
              <p className="text-xs text-slate-400">Net trajectory variance</p>
            </div>

            <div className="p-4 rounded-2xl border border-amber-500/20 bg-amber-500/5 space-y-1">
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Brain className="w-3.5 h-3.5" /> Avg Confidence Score
              </span>
              <div className="text-2xl font-black text-amber-300">
                {historyList.length > 0
                  ? Math.round(historyList.reduce((acc, curr) => acc + curr.confidenceScore, 0) / historyList.length)
                  : prediction.confidenceScore}%
              </div>
              <p className="text-xs text-slate-400">Ensemble accuracy rate</p>
            </div>
          </div>

          {/* Historical Salary Evolution Chart */}
          {historyList.length > 0 && (
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  Salary Prediction Trajectory Across Recorded Runs
                </h4>
                <span className="text-xs text-slate-400 font-mono">
                  Showing {historyList.length} logged evaluations
                </span>
              </div>

              <div className="h-64 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={[...historyList].reverse().map((h, idx) => ({
                      label: `Run #${idx + 1}`,
                      date: h.formattedDate,
                      role: h.desiredRole,
                      convertedSalary: Math.round(h.estimatedSalary * currentRate.rate),
                      usdSalary: h.estimatedSalary,
                      minSalary: Math.round(h.minimumSalary * currentRate.rate),
                      maxSalary: Math.round(h.maximumSalary * currentRate.rate),
                      exp: h.yearsExperience,
                      tier: h.companyTier,
                      id: h.id
                    }))}
                    margin={{ top: 10, right: 20, left: 10, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="historyColorSalary" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="label" stroke="#64748b" fontSize={11} tick={{ fill: '#94a3b8' }} />
                    <YAxis
                      stroke="#64748b"
                      fontSize={11}
                      tickFormatter={val => `${currentRate.symbol}${(val / 1000).toFixed(0)}k`}
                      tick={{ fill: '#94a3b8' }}
                    />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-[#0d1117] border border-cyan-500/40 p-3.5 rounded-xl shadow-2xl space-y-1.5 text-xs max-w-xs">
                              <div className="font-bold text-white flex justify-between gap-3 border-b border-white/10 pb-1">
                                <span>{data.label} ({data.date})</span>
                                <span className="text-cyan-400 font-mono">{data.id}</span>
                              </div>
                              <div className="text-cyan-400 font-black text-base">
                                {formatSalary(data.usdSalary)} / yr
                              </div>
                              <p className="text-slate-300 text-[11px]">
                                Role: <strong className="text-white">{data.role}</strong> ({data.exp} YOE)
                              </p>
                              <p className="text-slate-400 text-[10px]">
                                Tier: {data.tier}
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="convertedSalary"
                      stroke="#22d3ee"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#historyColorSalary)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* History Records Table / Cards List */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center justify-between">
              <span>Historical Evaluation Records ({filteredHistory.length})</span>
              <span className="text-xs text-slate-400 font-normal">
                Saved locally across sessions
              </span>
            </h4>

            {filteredHistory.length === 0 ? (
              <div className="p-8 rounded-2xl border border-white/5 bg-slate-900/30 text-center space-y-3">
                <History className="w-10 h-10 text-slate-600 mx-auto" />
                <p className="text-sm text-slate-400">
                  No prediction history matching "<span className="text-slate-200">{historySearchQuery}</span>" found.
                </p>
                <button
                  onClick={() => setHistorySearchQuery('')}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-cyan-400 transition-all cursor-pointer"
                >
                  Clear Search Filter
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredHistory.map((item, index) => {
                  const isCurrent = item.id === prediction.id;
                  const prevItem = filteredHistory[index + 1];
                  const salaryDiff = prevItem ? item.estimatedSalary - prevItem.estimatedSalary : 0;
                  const salaryDiffPct = prevItem ? Math.round((salaryDiff / prevItem.estimatedSalary) * 100) : 0;

                  return (
                    <div
                      key={item.id}
                      className={`p-5 rounded-2xl border transition-all space-y-3 ${
                        isCurrent
                          ? 'bg-cyan-500/10 border-cyan-500/40 ring-1 ring-cyan-500/30 shadow-lg shadow-cyan-500/5'
                          : 'bg-slate-900/40 border-white/5 hover:border-white/20'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-3">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold text-slate-300 font-mono">
                            {item.id}
                          </span>
                          <span className="text-slate-600">•</span>
                          <span className="text-xs text-slate-400 flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-slate-500" />
                            {item.formattedDate}
                          </span>
                          {isCurrent && (
                            <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-extrabold animate-pulse">
                              ★ Current Active Simulation
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          {prevItem && salaryDiff !== 0 && (
                            <span className={`text-xs font-extrabold px-2.5 py-1 rounded-lg border ${
                              salaryDiff > 0
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                            }`}>
                              {salaryDiff > 0 ? '+' : ''}{salaryDiffPct}% ({formatSalary(salaryDiff)}) vs prev
                            </span>
                          )}

                          <button
                            onClick={() => handleDeleteHistoryItem(item.id)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                            title="Delete this history record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                        <div>
                          <h5 className="font-extrabold text-base text-white">
                            {item.desiredRole}
                          </h5>
                          <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5">
                            <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                            {item.yearsExperience} Years Experience • {item.location}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                          <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-white/5">
                            Tier: {item.companyTier}
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-white/5">
                            Edu: {item.education}
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-white/5">
                            Skills: {item.skillsCount} Tagged
                          </span>
                        </div>

                        <div className="text-right sm:text-right">
                          <div className="text-xl font-black text-cyan-400">
                            {formatSalary(item.estimatedSalary)} / yr
                          </div>
                          <div className="text-[11px] text-slate-400">
                            Range: {formatSalary(item.minimumSalary)} – {formatSalary(item.maximumSalary)}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab: Education & Certification ROI Analyzer */}
      {activeTab === 'edu_roi' && (() => {
        // Pathway Presets
        const pathwayPresets = [
          {
            id: 'cert',
            title: 'Cloud & AI Professional Certifications',
            subtitle: 'AWS Solutions Architect, GCP ML Engineer, Kubernetes CKA',
            defaultCost: 6500,
            defaultDuration: 6,
            defaultBoost: 18,
            badge: 'High ROI & Speed',
            color: '#06B6D4',
            studyHours: '8–12 hrs/week',
            targetRoles: 'Senior Cloud Engineer, Lead ML Architect, Infrastructure Lead'
          },
          {
            id: 'masters',
            title: 'Executive Master’s in CS / Artificial Intelligence',
            subtitle: 'Online MS in Computer Science, Applied AI & Data Science',
            defaultCost: 28000,
            defaultDuration: 18,
            defaultBoost: 28,
            badge: 'Deep Technical Equity',
            color: '#3B82F6',
            studyHours: '15–20 hrs/week',
            targetRoles: 'Staff AI Engineer, Principal Scientist, ML Director'
          },
          {
            id: 'bootcamp',
            title: 'Specialized Engineering Bootcamp / Micro-Degree',
            subtitle: 'Full-Stack Modern Web, System Design & MLOps Immersion',
            defaultCost: 12500,
            defaultDuration: 8,
            defaultBoost: 22,
            badge: 'Fast Transition',
            color: '#10B981',
            studyHours: '20–25 hrs/week',
            targetRoles: 'Senior Full-Stack Engineer, MLOps Specialist'
          },
          {
            id: 'emba',
            title: 'Executive MBA / Tech Leadership Certificate',
            subtitle: 'Strategic Tech Management, Product Executive Leadership',
            defaultCost: 52000,
            defaultDuration: 24,
            defaultBoost: 34,
            badge: 'Executive Track',
            color: '#A855F7',
            studyHours: '12–16 hrs/week',
            targetRoles: 'VP of Engineering, CTO, Product Executive'
          }
        ];

        const baseVal = prediction.estimatedSalary;
        const currentEdu = prediction.input.education || 'Bachelor\'s Degree';

        // Calculations
        const annualBoostAmt = baseVal * (eduExpectedBoostPct / 100);
        // Effective years of boost in 5 years (considering duration delay)
        const activeYearsIn5YrWindow = Math.max(1, 5 - (eduDurationMonths / 12));
        const cumulative5YearGain = annualBoostAmt * activeYearsIn5YrWindow;
        const net5YearRoi = cumulative5YearGain - eduTuitionCost;
        const roiPercentage = eduTuitionCost > 0 ? Math.round((net5YearRoi / eduTuitionCost) * 100) : 0;
        const paybackMonths = annualBoostAmt > 0 ? Math.max(1, Math.round((eduTuitionCost / (annualBoostAmt / 12)))) : 0;

        // 5-Year Cumulative Trajectory Data for Chart
        const chartTrajectoryData = [0, 1, 2, 3, 4, 5].map(year => {
          const yearBase = Math.round(baseVal * Math.pow(1.04, year) * currentRate.rate);

          // Before program completion
          let yearWithCred = yearBase;
          if (year === 0) {
            yearWithCred = Math.round((baseVal - eduTuitionCost) * currentRate.rate);
          } else {
            const monthsActiveInYear = Math.max(0, Math.min(12, (year * 12) - eduDurationMonths));
            const yearUplift = (annualBoostAmt * (monthsActiveInYear / 12));
            yearWithCred = Math.round((baseVal * Math.pow(1.04, year) + yearUplift) * currentRate.rate);
          }

          return {
            year: year === 0 ? 'Now' : `Year ${year}`,
            withoutCred: yearBase,
            withCred: yearWithCred,
            diff: yearWithCred - yearBase
          };
        });

        return (
          <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold mb-2">
                  <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Educational Investment & Up-skilling ROI</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  5-Year Education & Certification ROI Simulator
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Evaluate the net financial return, payback period, and 5-year salary uplift of target degrees vs. certifications based on your baseline level (<strong className="text-cyan-400">{currentEdu}</strong>).
                </p>
              </div>

              <div className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-2xl border border-white/10 shrink-0">
                <div className="text-right">
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Baseline Education</div>
                  <div className="text-sm font-black text-cyan-300">{currentEdu}</div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                  <Award className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Target Credential Pathway Selector */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                1. Select Target Upskilling / Education Pathway
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {pathwayPresets.map(preset => {
                  const isSelected = selectedPathway === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => {
                        setSelectedPathway(preset.id as any);
                        setEduTuitionCost(preset.defaultCost);
                        setEduDurationMonths(preset.defaultDuration);
                        setEduExpectedBoostPct(preset.defaultBoost);
                      }}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                        isSelected
                          ? 'bg-cyan-500/10 border-cyan-500/50 ring-1 ring-cyan-500/30 shadow-lg shadow-cyan-500/10'
                          : 'bg-slate-900/40 border-white/5 hover:border-white/20'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md border" style={{ backgroundColor: `${preset.color}15`, color: preset.color, borderColor: `${preset.color}30` }}>
                            {preset.badge}
                          </span>
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                          )}
                        </div>

                        <h5 className="font-extrabold text-sm text-white line-clamp-2">
                          {preset.title}
                        </h5>
                        <p className="text-[11px] text-slate-400 line-clamp-2">
                          {preset.subtitle}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                        <span className="text-slate-400">Est. Cost: <strong className="text-white">{formatSalary(preset.defaultCost)}</strong></span>
                        <span className="text-emerald-400 font-bold">+{preset.defaultBoost}% Uplift</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Calculator Sliders & Live KPI Dashboard */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-900/50 p-6 rounded-2xl border border-white/5">
              {/* Left Column: Sliders */}
              <div className="lg:col-span-5 space-y-6">
                <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-cyan-400" />
                  Custom Education Parameters
                </h4>

                {/* Slider 1: Upfront Tuition */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-slate-300">Upfront Tuition & Materials Cost</span>
                    <span className="text-cyan-400 font-mono font-bold">{formatSalary(eduTuitionCost)}</span>
                  </div>
                  <input
                    type="range"
                    min={500}
                    max={80000}
                    step={500}
                    value={eduTuitionCost}
                    onChange={(e) => setEduTuitionCost(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>$500 (Self-study Cert)</span>
                    <span>$80,000 (Top Executive MBA)</span>
                  </div>
                </div>

                {/* Slider 2: Program Duration */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-slate-300">Program Duration</span>
                    <span className="text-cyan-400 font-mono font-bold">{eduDurationMonths} Months</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={24}
                    step={1}
                    value={eduDurationMonths}
                    onChange={(e) => setEduDurationMonths(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>1 Month (Fast Track)</span>
                    <span>24 Months (Part-time Master's)</span>
                  </div>
                </div>

                {/* Slider 3: Expected Post-Completion Boost % */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-slate-300">Expected Base Salary Uplift %</span>
                    <span className="text-emerald-400 font-mono font-bold">+{eduExpectedBoostPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={50}
                    step={1}
                    value={eduExpectedBoostPct}
                    onChange={(e) => setEduExpectedBoostPct(Number(e.target.value))}
                    className="w-full accent-emerald-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>+5% (Incremental)</span>
                    <span>+50% (Tier Jump)</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Calculated 5-Year Financial Metrics */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 space-y-1">
                  <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5" /> Annual Salary Uplift
                  </span>
                  <div className="text-2xl font-black text-emerald-300">
                    +{formatSalary(annualBoostAmt)} / yr
                  </div>
                  <p className="text-xs text-slate-400">
                    New Target: <strong className="text-white">{formatSalary(baseVal + annualBoostAmt)}</strong>
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 space-y-1">
                  <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5" /> 5-Year Cumulative Net ROI
                  </span>
                  <div className="text-2xl font-black text-cyan-300">
                    {formatSalary(net5YearRoi)}
                  </div>
                  <p className="text-xs text-slate-400">
                    Net after deducting {formatSalary(eduTuitionCost)} cost
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-purple-500/20 bg-purple-500/5 space-y-1">
                  <span className="text-[11px] font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" /> Return on Investment (ROI)
                  </span>
                  <div className="text-2xl font-black text-purple-300">
                    +{roiPercentage}% ROI
                  </div>
                  <p className="text-xs text-slate-400">
                    Gain ratio relative to tuition cost
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-amber-500/20 bg-amber-500/5 space-y-1">
                  <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Payback Period
                  </span>
                  <div className="text-2xl font-black text-amber-300">
                    {paybackMonths} Months
                  </div>
                  <p className="text-xs text-slate-400">
                    Time to break even on education tuition
                  </p>
                </div>
              </div>
            </div>

            {/* 5-Year Cumulative Salary Trajectory Comparison Chart */}
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  5-Year Cumulative Salary Trajectory: Baseline vs With Credential
                </h4>
                <div className="flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-500" /> Baseline Trajectory
                  </span>
                  <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> With Target Credential
                  </span>
                </div>
              </div>

              <div className="h-64 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartTrajectoryData} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorWithCred" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="year" stroke="#64748b" fontSize={11} tick={{ fill: '#94a3b8' }} />
                    <YAxis
                      stroke="#64748b"
                      fontSize={11}
                      tickFormatter={val => `${currentRate.symbol}${(val / 1000).toFixed(0)}k`}
                      tick={{ fill: '#94a3b8' }}
                    />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-[#0d1117] border border-cyan-500/40 p-3 rounded-xl shadow-2xl space-y-1.5 text-xs">
                              <div className="font-bold text-white border-b border-white/10 pb-1">
                                {data.year} Comparison
                              </div>
                              <div className="text-slate-300 flex justify-between gap-4">
                                <span>Baseline:</span>
                                <strong>{formatSalary(data.withoutCred / currentRate.rate)}</strong>
                              </div>
                              <div className="text-cyan-400 font-bold flex justify-between gap-4">
                                <span>With Credential:</span>
                                <strong>{formatSalary(data.withCred / currentRate.rate)}</strong>
                              </div>
                              <div className="text-emerald-400 text-[11px] font-bold pt-1 border-t border-white/10 flex justify-between gap-4">
                                <span>Annual Gain Delta:</span>
                                <span>+{formatSalary(data.diff / currentRate.rate)}</span>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Area type="monotone" dataKey="withoutCred" stroke="#64748b" strokeWidth={2} fill="transparent" strokeDasharray="4 4" />
                    <Area type="monotone" dataKey="withCred" stroke="#22d3ee" strokeWidth={3} fillOpacity={1} fill="url(#colorWithCred)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Comprehensive Upskilling Pathways Matrix */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                <Target className="w-4 h-4 text-cyan-400" />
                Target Career Doors & Role Unlocks by Pathway
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pathwayPresets.map(preset => (
                  <div key={preset.id} className="p-5 rounded-2xl border border-white/5 bg-slate-900/30 space-y-3">
                    <div className="flex items-center justify-between">
                      <h5 className="font-bold text-white text-base">{preset.title}</h5>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-cyan-300 border border-white/10">
                        {preset.studyHours}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400">
                      {preset.subtitle}
                    </p>

                    <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 space-y-1">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Unlocked Senior Roles</span>
                      <p className="text-xs font-semibold text-emerald-300">{preset.targetRoles}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Tab: Historical & Market 5-Year Trend */}
      {activeTab === 'trend' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold mb-2">
                <Activity className="w-3.5 h-3.5 text-cyan-400" />
                <span>Historical Benchmarks vs. 5-Year Market Projections</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Historical Salary Trend & 5-Year Market Comparison
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Visualizing how your predicted trajectory compares to market averages and top 10th percentile benchmarks from 2022 to 2030.
              </p>
            </div>

            <div className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-2xl border border-white/10">
              <div className="text-right">
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Market Outperformance</div>
                <div className="text-lg font-black text-emerald-400">+35% Alpha Premium</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/5">
              <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">Your 5-Yr Growth</span>
              <div className="text-2xl font-black text-white my-1">+60% Projected</div>
              <p className="text-xs text-slate-400">From {formatSalary(baseEst)} to {formatSalary(baseEst * 1.6)}</p>
            </div>

            <div className="p-4 rounded-2xl border border-slate-700/50 bg-slate-900/40">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Market Avg 5-Yr Growth</span>
              <div className="text-2xl font-black text-slate-200 my-1">+37% Industry Avg</div>
              <p className="text-xs text-slate-400">Standard market median progression</p>
            </div>

            <div className="p-4 rounded-2xl border border-purple-500/20 bg-purple-500/5">
              <span className="text-[11px] font-bold text-purple-400 uppercase tracking-wider">Top 10th Percentile Ceiling</span>
              <div className="text-2xl font-black text-purple-300 my-1">{formatSalary(baseEst * 1.8)}</div>
              <p className="text-xs text-slate-400">Executive tier by 2030</p>
            </div>

            <div className="p-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
              <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">Confidence Interval</span>
              <div className="text-2xl font-black text-emerald-300 my-1">{prediction.confidenceScore}%</div>
              <p className="text-xs text-slate-400">Range: {formatSalary(prediction.minimumSalary)} - {formatSalary(prediction.maximumSalary)}</p>
            </div>
          </div>

          {/* Interactive Recharts Composed Chart */}
          <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                Multi-Year Compensation Trend (2022 – 2030)
              </h4>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                  <span className="w-3 h-3 rounded-full bg-cyan-400 inline-block" /> Your Trajectory
                </span>
                <span className="flex items-center gap-1.5 text-slate-400">
                  <span className="w-3 h-3 rounded-full bg-slate-400 inline-block" /> Market Average
                </span>
                <span className="flex items-center gap-1.5 text-purple-400">
                  <span className="w-3 h-3 rounded-full bg-purple-400 inline-block" /> Top 10%
                </span>
              </div>
            </div>

            <div className="h-80 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={historicalTrendData} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="year" stroke="#64748b" fontSize={11} tick={{ fill: '#94a3b8' }} />
                  <YAxis
                    stroke="#64748b"
                    fontSize={11}
                    tickFormatter={val => `${currentRate.symbol}${(val / 1000).toFixed(0)}k`}
                    tick={{ fill: '#94a3b8' }}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-[#0d1117] border border-slate-700 p-3.5 rounded-xl shadow-2xl space-y-2 text-xs">
                            <div className="font-bold text-white border-b border-slate-800 pb-1 flex justify-between gap-4">
                              <span>Year: {label}</span>
                              <span className="text-cyan-400">{data.phase}</span>
                            </div>
                            <div className="space-y-1">
                              <p className="text-cyan-400 font-bold flex justify-between gap-4">
                                <span>Your Predicted Salary:</span>
                                <span>{currentRate.symbol}{Number(data.yourSalary).toLocaleString()}</span>
                              </p>
                              <p className="text-slate-300 flex justify-between gap-4">
                                <span>Market Average:</span>
                                <span>{currentRate.symbol}{Number(data.marketAvg).toLocaleString()}</span>
                              </p>
                              <p className="text-purple-300 flex justify-between gap-4">
                                <span>Top 10th Percentile:</span>
                                <span>{currentRate.symbol}{Number(data.top10Percentile).toLocaleString()}</span>
                              </p>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <ReferenceLine x="2025 (Current)" stroke="#22d3ee" strokeDasharray="4 4" label={{ value: 'Current AI Prediction', fill: '#22d3ee', fontSize: 10, position: 'top' }} />
                  <Line type="monotone" dataKey="yourSalary" name="Your Trajectory" stroke="#22d3ee" strokeWidth={3.5} dot={{ r: 5, fill: '#22d3ee' }} activeDot={{ r: 8, fill: '#06b6d4' }} />
                  <Line type="monotone" dataKey="marketAvg" name="Market Average" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="top10Percentile" name="Top 10% Tier" stroke="#c084fc" strokeWidth={2} dot={{ r: 3 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Key Insights & Growth Drivers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 space-y-2">
              <h5 className="font-bold text-sm text-cyan-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Tech Stack Monetization
              </h5>
              <p className="text-xs text-slate-300 leading-relaxed">
                Your combination of specialized skills provides a +18% premium over generic market averages, putting you ahead of standard market growth curves.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 space-y-2">
              <h5 className="font-bold text-sm text-blue-400 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" /> Compound Annual Growth
              </h5>
              <p className="text-xs text-slate-300 leading-relaxed">
                Market average salaries expand at ~4.2% annually, while your predicted trajectory tracks an optimized 9.8% CAGR with tier progression.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 space-y-2">
              <h5 className="font-bold text-sm text-purple-400 flex items-center gap-2">
                <Award className="w-4 h-4" /> Top Percentile Path
              </h5>
              <p className="text-xs text-slate-300 leading-relaxed">
                Acquiring high-impact target skills can bridge the gap to the Top 10th Percentile ({formatSalary(baseEst * 1.8)}) by 2030.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: 6 ML Models Breakdown */}
      {activeTab === 'models' && (
        <div className="space-y-6">
          <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl">
            <h3 className="font-bold text-xl text-white mb-2">
              Machine Learning Models Ensemble Output
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Our framework combines outputs from 6 distinct algorithms weighted by their historical cross-validation accuracy.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {prediction.mlModelsBreakdown.map((model, idx) => (
                <div
                  key={model.modelName}
                  className="p-6 rounded-2xl border border-white/10 bg-slate-900/40 hover:border-cyan-500/30 transition-all space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Weight: {Math.round(model.weight * 100)}%
                    </span>
                    <span className="text-xs text-slate-500">Model #{idx + 1}</span>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-lg text-white">
                      {model.modelName}
                    </h4>
                    <div className="text-2xl font-black text-cyan-400 my-1">
                      {formatSalary(model.predictedSalary)}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Key Feature Importance:
                    </p>
                    <ul className="space-y-1">
                      {model.keyFactors.map(k => (
                        <li key={k.name} className="text-xs flex items-center justify-between text-slate-300">
                          <span>• {k.name}</span>
                          <span className="font-bold text-emerald-400">+{k.impact}%</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: 10-Year Salary Growth Forecast */}
      {activeTab === 'forecast' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-bold text-xl text-white">
                10-Year Career Salary Growth Forecast
              </h3>
              <p className="text-xs text-slate-400">
                Projected trajectory considering skill adoption, promotion probabilities, and level advancement.
              </p>
            </div>
          </div>

          <div className="h-80 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecastChartData}>
                <defs>
                  <linearGradient id="colorOptimistic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExpected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="timeframe" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} tickFormatter={val => `${currentRate.symbol}${(val/1000).toFixed(0)}k`} />
                <Tooltip
                  formatter={(val: any) => [`${currentRate.symbol}${Number(val).toLocaleString()}`, 'Salary']}
                  contentStyle={{ backgroundColor: '#0d1117', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                />
                <Legend />
                <Area type="monotone" dataKey="Optimistic" stroke="#22d3ee" fillOpacity={1} fill="url(#colorOptimistic)" />
                <Area type="monotone" dataKey="Expected" stroke="#3b82f6" fillOpacity={1} fill="url(#colorExpected)" />
                <Area type="monotone" dataKey="Conservative" stroke="#64748b" strokeDasharray="3 3" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            {prediction.futureSalaryForecast.slice(1, 4).map(f => (
              <div key={f.timeframe} className="p-4 rounded-2xl border border-white/10 bg-slate-900/40">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                  {f.timeframe} Milestone
                </span>
                <h4 className="font-extrabold text-sm text-white my-1">
                  {f.milestoneTitle}
                </h4>
                <div className="text-xl font-black text-white">
                  {formatSalary(f.expectedSalary)}
                </div>
                <div className="text-xs font-semibold text-emerald-400 mt-1">
                  Promotion Probability: {f.promotionProbability}%
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Skill Financial Impact */}
      {activeTab === 'skills' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div>
            <h3 className="font-bold text-xl text-white">
              Financial Impact of Specific Skills
            </h3>
            <p className="text-xs text-slate-400">
              How much each possessed skill adds to your paycheck, and what missing skills are costing you.
            </p>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillChartData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} interval={0} angle={-15} textAnchor="end" />
                <YAxis stroke="#64748b" fontSize={12} unit="%" />
                <Tooltip
                  formatter={(val: any) => [`+${val}% Salary Boost`, 'Impact']}
                  contentStyle={{ backgroundColor: '#0d1117', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                />
                <Bar dataKey="boost" radius={[8, 8, 0, 0]}>
                  {skillChartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.status === 'possessed' ? '#22d3ee' : '#f59e0b'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 space-y-3">
              <h4 className="font-bold text-sm text-cyan-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" /> Possessed High-Impact Skills
              </h4>
              <ul className="space-y-2">
                {prediction.skillImpacts.filter(s => s.status === 'possessed').map(s => (
                  <li key={s.skill} className="text-xs flex justify-between items-center text-slate-300">
                    <span className="font-medium">{s.skill}</span>
                    <span className="font-bold text-cyan-400">+{s.salaryBoostPercent}% ({formatSalary(s.monetaryValue)})</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5 space-y-3">
              <h4 className="font-bold text-sm text-amber-400 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-400" /> Missing High-Value Skills
              </h4>
              <ul className="space-y-2">
                {prediction.skillImpacts.filter(s => s.status === 'missing').map(s => (
                  <li key={s.skill} className="text-xs flex justify-between items-center text-slate-300">
                    <span className="font-medium">{s.skill}</span>
                    <span className="font-bold text-amber-400">Potential +{s.salaryBoostPercent}% ({formatSalary(s.monetaryValue)})</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Career Roadmap & Action Plan */}
      {activeTab === 'roadmap' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-8">
          <div>
            <h3 className="font-bold text-xl text-white">
              Personalized Career Advancement Plan
            </h3>
            <p className="text-xs text-slate-400">
              Actionable projects, certifications, and learning milestones to reach your target role.
            </p>
          </div>

          {/* Recommended Certifications */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
              <Award className="w-4 h-4 text-cyan-400" /> Recommended Certifications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prediction.careerRoadmap.recommendedCertifications.map(c => (
                <div key={c.name} className="p-4 rounded-2xl border border-white/10 bg-slate-900/40 flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-sm text-white">{c.name}</h5>
                    <p className="text-xs text-slate-400">{c.provider} • {c.cost}</p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {c.impactBoost}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Projects */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-400" /> Suggested High-Impact Portfolio Projects
            </h4>
            <div className="space-y-3">
              {prediction.recommendedProjects.map((proj, idx) => (
                <div key={idx} className="p-4 rounded-2xl border border-white/10 bg-slate-900/40 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    #{idx + 1}
                  </div>
                  <p className="text-xs font-medium text-slate-300 leading-relaxed">
                    {proj}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hidden Printable PDF Report Template for Canvas Capture */}
      <div id="salary-prediction-pdf-report" style={{ display: 'none', width: '800px', padding: '32px', backgroundColor: '#0D1117', color: '#FFFFFF', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #1E293B', paddingBottom: '16px', marginBottom: '24px' }}>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#22D3EE', margin: 0 }}>AQENIS ENTERPRISE COMPENSATION REPORT</h1>
            <p style={{ fontSize: '12px', color: '#94A3B8', marginTop: '4px' }}>AI Salary Prediction & 10-Year Trajectory Analysis</p>
          </div>
          <div style={{ textAlign: 'right', fontSize: '11px', color: '#94A3B8' }}>
            <p style={{ margin: 0 }}>Report ID: <strong style={{ color: '#22D3EE' }}>{prediction.id}</strong></p>
            <p style={{ margin: '2px 0 0 0' }}>Date: {new Date().toLocaleDateString()}</p>
          </div>
        </div>

        {/* Executive Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '16px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px', padding: '16px' }}>
            <p style={{ fontSize: '10px', color: '#22D3EE', fontWeight: 'bold', textTransform: 'uppercase', margin: 0 }}>Target Annual Market Salary</p>
            <h2 style={{ fontSize: '32px', fontWeight: '900', color: '#FFFFFF', margin: '8px 0' }}>{formatSalary(prediction.estimatedSalary)} <span style={{ fontSize: '12px', color: '#94A3B8' }}>/ yr</span></h2>
            <div style={{ fontSize: '11px', color: '#34D399' }}>
              Min: {formatSalary(prediction.minimumSalary)} — Max: {formatSalary(prediction.maximumSalary)}
            </div>
          </div>

          <div style={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px', padding: '16px' }}>
            <p style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 'bold', textTransform: 'uppercase', margin: 0 }}>Confidence Score</p>
            <h2 style={{ fontSize: '28px', fontWeight: '900', color: '#22D3EE', margin: '8px 0' }}>{prediction.confidenceScore}%</h2>
            <p style={{ fontSize: '10px', color: '#64748B', margin: 0 }}>Model Consensus</p>
          </div>

          <div style={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px', padding: '16px' }}>
            <p style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 'bold', textTransform: 'uppercase', margin: 0 }}>Career Score</p>
            <h2 style={{ fontSize: '28px', fontWeight: '900', color: '#818CF8', margin: '8px 0' }}>{prediction.careerScore} / 100</h2>
            <p style={{ fontSize: '10px', color: '#64748B', margin: 0 }}>Top 15th Percentile</p>
          </div>
        </div>

        {/* AI Rationale */}
        <div style={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px', padding: '16px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#22D3EE', margin: '0 0 8px 0' }}>AI Prediction Rationale</h3>
          <p style={{ fontSize: '11px', lineHeight: '1.6', color: '#CBD5E1', margin: 0 }}>{prediction.explanationText}</p>
        </div>

        {/* Peer Market Position Card */}
        <div style={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px', padding: '16px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#22D3EE', margin: '0 0 12px 0' }}>Anonymous Peer Market Benchmarks ({peerSampleSize.toLocaleString()} Profiles)</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
            <div style={{ backgroundColor: '#162032', padding: '12px', borderRadius: '8px', border: '1px solid #1E293B' }}>
              <p style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 'bold', margin: '0 0 4px 0' }}>Your Percentile Rank</p>
              <p style={{ fontSize: '20px', fontWeight: '900', color: '#22D3EE', margin: 0 }}>{userPercentileRank}th Percentile</p>
              <p style={{ fontSize: '10px', color: '#34D399', margin: '4px 0 0 0' }}>Top {Math.max(1, 100 - userPercentileRank)}% Market Tier</p>
            </div>
            <div style={{ backgroundColor: '#162032', padding: '12px', borderRadius: '8px', border: '1px solid #1E293B' }}>
              <p style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 'bold', margin: '0 0 4px 0' }}>vs. Peer Median (50th)</p>
              <p style={{ fontSize: '20px', fontWeight: '900', color: '#34D399', margin: 0 }}>{salaryVsMedianUSD >= 0 ? '+' : ''}{formatSalary(salaryVsMedianUSD)}</p>
              <p style={{ fontSize: '10px', color: '#94A3B8', margin: '4px 0 0 0' }}>Median: {formatSalary(peerMedian)}</p>
            </div>
            <div style={{ backgroundColor: '#162032', padding: '12px', borderRadius: '8px', border: '1px solid #1E293B' }}>
              <p style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 'bold', margin: '0 0 4px 0' }}>Top 10% Tier (90th Pct)</p>
              <p style={{ fontSize: '20px', fontWeight: '900', color: '#C084FC', margin: 0 }}>{formatSalary(peer90th)}</p>
              <p style={{ fontSize: '10px', color: '#94A3B8', margin: '4px 0 0 0' }}>P25: {formatSalary(peer25th)} | P75: {formatSalary(peer75th)}</p>
            </div>
          </div>
        </div>

        {/* Total Compensation Package Breakdown Card */}
        <div style={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px', padding: '16px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#22D3EE', margin: '0 0 12px 0' }}>Total Compensation Package Structure</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '12px' }}>
            {totalCompComponents.map(c => (
              <div key={c.name} style={{ backgroundColor: '#162032', padding: '12px', borderRadius: '8px', border: '1px solid #1E293B' }}>
                <p style={{ fontSize: '10px', color: c.color, fontWeight: 'bold', margin: '0 0 4px 0' }}>{c.name}</p>
                <p style={{ fontSize: '16px', fontWeight: '900', color: '#FFFFFF', margin: '0 0 4px 0' }}>{formatSalary(c.usdAmount)}</p>
                <p style={{ fontSize: '10px', color: '#94A3B8', margin: 0 }}>{c.percentage}% of total package</p>
              </div>
            ))}
          </div>
        </div>

        {/* Trajectory Table */}
        <div style={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px', padding: '16px', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#22D3EE', margin: '0 0 12px 0' }}>10-Year Salary Trajectory Breakdown</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                <th style={{ padding: '8px' }}>Timeframe</th>
                <th style={{ padding: '8px' }}>Milestone</th>
                <th style={{ padding: '8px' }}>Expected Salary</th>
                <th style={{ padding: '8px' }}>Conservative</th>
                <th style={{ padding: '8px' }}>Optimistic</th>
                <th style={{ padding: '8px' }}>Promotion Prob.</th>
              </tr>
            </thead>
            <tbody>
              {prediction.futureSalaryForecast.map((f, idx) => (
                <tr key={f.timeframe} style={{ borderBottom: '1px solid #1E293B', backgroundColor: idx % 2 === 0 ? 'transparent' : '#162032' }}>
                  <td style={{ padding: '8px', color: '#22D3EE', fontWeight: 'bold' }}>{f.timeframe}</td>
                  <td style={{ padding: '8px', color: '#FFFFFF' }}>{f.milestoneTitle}</td>
                  <td style={{ padding: '8px', color: '#FFFFFF', fontWeight: 'bold' }}>{formatSalary(f.expectedSalary)}</td>
                  <td style={{ padding: '8px', color: '#94A3B8' }}>{formatSalary(f.conservativeSalary)}</td>
                  <td style={{ padding: '8px', color: '#38BDF8' }}>{formatSalary(f.optimisticSalary)}</td>
                  <td style={{ padding: '8px', color: '#34D399', fontWeight: 'bold' }}>{f.promotionProbability}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Skills Valuation */}
        <div style={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: '12px', padding: '16px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#22D3EE', margin: '0 0 8px 0' }}>Skill Financial Valuation</h3>
          <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '11px', color: '#CBD5E1' }}>
            {prediction.skillImpacts.map(s => (
              <li key={s.skill} style={{ marginBottom: '4px' }}>
                <strong>{s.skill}</strong> ({s.status}): +{s.salaryBoostPercent}% Boost ({formatSalary(s.monetaryValue)})
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Social Media Share Summary Card Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-[#0D1117] rounded-3xl border border-white/10 shadow-2xl p-6 sm:p-8 space-y-6 my-8">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <Share2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Shareable Career Trajectory Summary</h3>
                  <p className="text-xs text-slate-400">Export as an image or share directly to LinkedIn & X</p>
                </div>
              </div>
              <button
                onClick={() => setShowShareModal(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* The Shareable Summary Card Element (Rendered for capture) */}
            <div className="p-1 rounded-2xl bg-gradient-to-br from-cyan-500/30 via-slate-800 to-purple-500/30">
              <div
                id="shareable-career-summary-card"
                className="bg-[#0B0F17] rounded-xl p-6 sm:p-8 space-y-6 text-white border border-white/10 relative overflow-hidden"
              >
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

                {/* Card Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4 relative z-10">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-black text-slate-950 text-sm shadow-md shadow-cyan-500/20">
                      AQ
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-cyan-400 uppercase tracking-widest flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> AQENIS AI COMPENSATION INTELLIGENCE
                      </div>
                      <div className="text-xs text-slate-400 font-mono">Prediction ID: #{prediction.id || 'AQ-89421'}</div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-[10px] font-extrabold uppercase">
                    Verified Analysis
                  </span>
                </div>

                {/* Candidate Info & Primary Salary Target */}
                <div className="space-y-4 relative z-10">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                      {prediction.input.desiredRole || 'Senior Software Engineer'}
                    </h2>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                      <span>{prediction.input.yearsExperience || 5} Years Experience</span>
                      <span>•</span>
                      <span>{prediction.input.location || 'United States'}</span>
                      <span>•</span>
                      <span>{prediction.input.companyTier || 'Tier 1 Tech'}</span>
                    </p>
                  </div>

                  {/* Main Highlight Box */}
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-slate-900 to-purple-500/10 border border-cyan-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">
                        Predicted Market Target Salary
                      </span>
                      <div className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-0.5">
                        {formatSalary(prediction.estimatedSalary)} <span className="text-xs font-normal text-slate-400">/ yr</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 font-mono">
                        Range: {formatSalary(prediction.minimumSalary)} – {formatSalary(prediction.maximumSalary)}
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950/80 border border-white/10 text-right shrink-0">
                      <div className="text-[10px] font-bold text-slate-400 uppercase">Ensemble Accuracy</div>
                      <div className="text-xl font-black text-emerald-400 flex items-center justify-end gap-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        {prediction.confidenceScore}%
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3-Grid Key Highlights */}
                <div className="grid grid-cols-3 gap-3 relative z-10">
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-white/5 space-y-1">
                    <span className="text-[9px] uppercase font-bold text-cyan-400 tracking-wider block">5-Yr Target Uplift</span>
                    <span className="text-sm font-extrabold text-white block">
                      +{prediction.futureSalaryForecast && prediction.futureSalaryForecast[3]
                        ? formatSalary(prediction.futureSalaryForecast[3].expectedSalary - prediction.estimatedSalary)
                        : '$50,000+'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/80 border border-white/5 space-y-1">
                    <span className="text-[9px] uppercase font-bold text-purple-400 tracking-wider block">Peer Rank</span>
                    <span className="text-sm font-extrabold text-white block">
                      {userPercentileRank}th Percentile
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/80 border border-white/5 space-y-1">
                    <span className="text-[9px] uppercase font-bold text-amber-400 tracking-wider block">Career Score</span>
                    <span className="text-sm font-extrabold text-white block">
                      {prediction.careerScore}/100 Tier
                    </span>
                  </div>
                </div>

                {/* Valued Top Skills */}
                <div className="space-y-2 relative z-10">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Highest Valued Power Skills
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {prediction.skillImpacts.slice(0, 4).map(s => (
                      <span key={s.skill} className="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-200 border border-cyan-500/20 text-xs font-semibold flex items-center gap-1">
                        <span>{s.skill}</span>
                        <span className="text-cyan-400 font-bold">+{s.salaryBoostPercent}%</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Watermark Footer */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-500 relative z-10 font-mono">
                  <span>Powered by AQENIS Compensation Engine</span>
                  <span className="text-cyan-400 font-bold">aqenis.ai</span>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={handleCopyCardImage}
                  disabled={isCapturingCard}
                  className="px-4 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs transition-all shadow-lg shadow-cyan-500/20 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isCapturingCard ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Generating Image...</span>
                    </>
                  ) : cardCopiedSuccess ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Image Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Card Image</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleDownloadCardPng}
                  disabled={isCapturingCard}
                  className="px-4 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs border border-white/10 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4 text-cyan-400" />
                  <span>Download Card (PNG)</span>
                </button>
              </div>

              {/* Direct Social Share Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={handleShareLinkedIn}
                  className="px-4 py-2.5 rounded-2xl bg-[#0A66C2]/20 hover:bg-[#0A66C2]/30 text-[#0A66C2] border border-[#0A66C2]/40 font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Share on LinkedIn</span>
                </button>

                <button
                  onClick={handleShareTwitter}
                  className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Post on X (Twitter)</span>
                </button>

                <button
                  onClick={handleCopyShareText}
                  className="px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-white/10 font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {textCopiedSuccess ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Post Text Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copy Post Text</span>
                    </>
                  )}
                </button>
              </div>

              <div className="text-center pt-2">
                <button
                  onClick={handleCopyShareLink}
                  className="text-xs text-slate-400 hover:text-cyan-400 transition-all inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>{linkCopiedSuccess ? 'Direct Link Copied to Clipboard!' : 'Copy Direct Share Link (https://aqenis.ai)'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Salary Alert Modal */}
      {showAlertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-fadeIn">
          <div className="relative w-full max-w-lg bg-[#0D1117] rounded-3xl border border-white/10 shadow-2xl p-6 sm:p-8 space-y-6 my-8">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Bell className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Set Target Compensation Alert</h3>
                  <p className="text-xs text-slate-400">Track real-time market shifts & get notified when benchmarks cross target</p>
                </div>
              </div>
              <button
                onClick={() => setShowAlertModal(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {alertSubmitted ? (
              /* Success State */
              <div className="p-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-center space-y-4 my-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto">
                  <Check className="w-6 h-6 text-emerald-400" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-extrabold text-white">Salary Alert Activated!</h4>
                  <p className="text-xs text-slate-300">
                    We will send market alert notifications to <strong className="text-emerald-300">{alertEmail}</strong> as soon as verified compensation for <strong className="text-white">{prediction.input.desiredRole || 'your role'}</strong> reaches or exceeds <strong className="text-emerald-300">{formatSalary(alertTargetSalary)}</strong>.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-slate-400 text-left space-y-1">
                  <div className="flex justify-between">
                    <span>Role Target:</span>
                    <span className="text-white font-bold">{prediction.input.desiredRole || 'AI / ML Engineer'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Threshold:</span>
                    <span className="text-emerald-400 font-bold">{formatSalary(alertTargetSalary)} / yr</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Frequency:</span>
                    <span className="text-cyan-300 capitalize">{alertFrequency === 'threshold' ? 'Real-time Crossing' : alertFrequency}</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowAlertModal(false)}
                  className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all cursor-pointer"
                >
                  Done & Close
                </button>
              </div>
            ) : (
              /* Configuration Form State */
              <div className="space-y-5">
                {/* Current Target Summary Box */}
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Tracked Role & Tier</span>
                    <span className="text-sm font-extrabold text-white">{prediction.input.desiredRole || 'Senior Engineer'}</span>
                    <p className="text-[11px] text-slate-400">{prediction.input.location} • {prediction.input.companyTier}</p>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Current Benchmark</span>
                    <span className="text-sm font-black text-cyan-400">{formatSalary(prediction.estimatedSalary)}</span>
                  </div>
                </div>

                {/* Target Salary Slider & Presets */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-bold text-slate-200 flex items-center gap-1.5">
                      <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                      Target Compensation Threshold
                    </label>
                    <span className="text-amber-400 font-mono font-black text-sm">
                      {formatSalary(alertTargetSalary)}
                    </span>
                  </div>

                  <input
                    type="range"
                    min={Math.round(prediction.estimatedSalary * 0.8)}
                    max={Math.round(prediction.estimatedSalary * 1.8)}
                    step={2500}
                    value={alertTargetSalary}
                    onChange={(e) => setAlertTargetSalary(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />

                  {/* Preset Buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAlertTargetSalary(Math.round(prediction.estimatedSalary * 1.10))}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-white/5 text-[10px] font-bold transition-all cursor-pointer"
                    >
                      +10% Stretch
                    </button>
                    <button
                      type="button"
                      onClick={() => setAlertTargetSalary(Math.round(prediction.estimatedSalary * 1.25))}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-white/5 text-[10px] font-bold transition-all cursor-pointer"
                    >
                      +25% Next Tier
                    </button>
                    <button
                      type="button"
                      onClick={() => setAlertTargetSalary(Math.round(prediction.estimatedSalary * 1.40))}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-white/5 text-[10px] font-bold transition-all cursor-pointer"
                    >
                      +40% Exec Jump
                    </button>
                  </div>
                </div>

                {/* Email Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-cyan-400" />
                    Notification Email Address
                  </label>
                  <input
                    type="email"
                    value={alertEmail}
                    onChange={(e) => setAlertEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
                  />
                </div>

                {/* Alert Frequency Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-200">Trigger Frequency</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'threshold', label: 'Threshold Cross' },
                      { id: 'weekly', label: 'Weekly Digest' },
                      { id: 'monthly', label: 'Monthly Report' }
                    ].map(f => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setAlertFrequency(f.id as any)}
                        className={`py-2 px-2 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                          alertFrequency === f.id
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                            : 'bg-slate-900/60 text-slate-400 border-white/5 hover:border-white/20'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  type="button"
                  onClick={() => setAlertSubmitted(true)}
                  className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-all shadow-lg shadow-amber-500/20 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Bell className="w-4 h-4 text-slate-950" />
                  <span>Activate Salary Alert</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
