export type UserRole = 'Guest' | 'Registered User' | 'Premium User' | 'Career Mentor' | 'Recruiter' | 'Administrator';

export type EmploymentType = 'Full-Time' | 'Part-Time' | 'Contract' | 'Freelance' | 'Internship';
export type RemotePreference = 'Onsite' | 'Hybrid' | 'Remote';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  profilePhoto?: string;
  role: UserRole;
  country: string;
  state: string;
  city: string;
  currentRole: string;
  desiredRole: string;
  educationLevel: 'High School' | 'Bachelor' | 'Master' | 'Doctorate' | 'Self-Taught' | 'Bootcamp';
  college?: string;
  graduationYear?: number;
  yearsExperience: number;
  skills: string[];
  frameworks: string[];
  cloudSkills: string[];
  languages: string[];
  certifications: string[];
  resumeUrl?: string;
  resumeFileName?: string;
  githubUsername?: string;
  portfolioUrl?: string;
  linkedInUrl?: string;
  currentSalary?: number;
  expectedSalary?: number;
  preferredLocation: string;
  remotePreference: RemotePreference;
  employmentType: EmploymentType;
  currency: string;
}

export interface PredictionInput {
  jobTitle: string;
  desiredRole: string;
  industry: string;
  yearsExperience: number;
  educationLevel: string;
  collegeTier: 'Top Tier' | 'Mid Tier' | 'Standard' | 'Self-Learner';
  skills: string[];
  frameworks: string[];
  cloudSkills: string[];
  certifications: string[];
  locationCountry: string;
  locationCity: string;
  companySize: 'Startup (<50)' | 'Mid-size (50-500)' | 'Enterprise (500-5000)' | 'Tech Giant (5000+)';
  remotePreference: RemotePreference;
  currentSalary?: number;
  expectedSalary?: number;
  currency: string;
  githubUsername?: string;
  resumeText?: string;
  projectsCount?: number;
  githubStarsCount?: number;
}

export interface MLModelResult {
  modelName: 'Random Forest' | 'XGBoost' | 'LightGBM' | 'CatBoost' | 'Neural Networks' | 'Gradient Boosting';
  predictedSalary: number;
  confidenceScore: number;
  weight: number;
  keyFactors: { name: string; impact: number; type: 'positive' | 'negative' | 'neutral' }[];
}

export interface SkillImpact {
  skill: string;
  category: 'Technical' | 'Cloud' | 'Framework' | 'Soft Skill' | 'Certification';
  salaryBoostPercent: number;
  monetaryValue: number;
  inDemandScore: number; // 0 - 100
  status: 'possessed' | 'missing' | 'recommended';
}

export interface SalaryForecastPoint {
  timeframe: 'Current' | '6 Months' | '1 Year' | '3 Years' | '5 Years' | '10 Years';
  conservativeSalary: number;
  expectedSalary: number;
  optimisticSalary: number;
  promotionProbability: number; // percentage
  milestoneTitle: string;
}

export interface ResumeAnalysisResult {
  overallScore: number; // 0 - 100
  atsScore: number;
  grammarFormattingScore: number;
  keywordScore: number;
  extractedSkills: string[];
  missingKeywords: string[];
  completeness: number;
  strengths: string[];
  improvements: string[];
  actionItems: string[];
}

export interface GithubAnalysisResult {
  developerScore: number; // 0 - 100
  repoCount: number;
  totalStars: number;
  totalForks: number;
  commitActivityScore: number;
  contributionGraphData: { day: string; count: number }[];
  primaryLanguages: { name: string; percentage: number; color: string }[];
  readmeQualityScore: number;
  projectDiversityScore: number;
  openSourceContributionsScore: number;
  insights: string[];
  recommendedProjects: string[];
}

export interface PortfolioAnalysisResult {
  overallRating: number; // 0 - 100
  designScore: number;
  performanceScore: number;
  responsivenessScore: number;
  seoScore: number;
  creativityScore: number;
  projectShowcaseScore: number;
  suggestions: string[];
}

export interface CareerRoadmap {
  currentRole: string;
  targetRole: string;
  timeToReachMonths: number;
  salaryIncreasePotentialPercent: number;
  missingSkills: string[];
  recommendedCertifications: { name: string; provider: string; impactBoost: string; cost: string }[];
  recommendedProjects: { title: string; difficulty: string; techStack: string[]; description: string }[];
  learningPhases: {
    phase: string;
    title: string;
    duration: string;
    keyTopics: string[];
    actionItems: string[];
  }[];
}

export interface LocationSalaryComparison {
  country: string;
  city: string;
  averageSalaryUSD: number;
  localSalary: number;
  currency: string;
  costOfLivingIndex: number; // Base 100 (e.g., NY = 100)
  estimatedTaxRatePercent: number;
  netAnnualTakeHomeUSD: number;
  remoteOptionAvailability: string;
}

export interface CompensationBreakdown {
  baseSalary: number;
  rsuEquity: number;
  annualBonus: number;
  signingBonusOrPerks: number;
  benefitsValue?: number;
}

export interface PredictionOutput {
  id: string;
  timestamp: string;
  estimatedSalary: number;
  minimumSalary: number;
  maximumSalary: number;
  currency: string;
  confidenceScore: number; // 0 - 100
  explanationText: string;
  mlModelsBreakdown: MLModelResult[];
  skillImpacts: SkillImpact[];
  compensationBreakdown?: CompensationBreakdown;
  resumeScore?: number;
  githubScore?: number;
  portfolioScore?: number;
  careerScore: number; // 0 - 100
  interviewReadinessScore: number; // 0 - 100
  jobMatchScore: number; // 0 - 100
  futureSalaryForecast: SalaryForecastPoint[];
  missingSkills: string[];
  recommendedCertifications: string[];
  recommendedProjects: string[];
  careerRoadmap: CareerRoadmap;
}

export interface MarketTrendSkill {
  name: string;
  category: string;
  averageSalaryUSD: number;
  demandGrowthPercent: number;
  popularityScore: number;
}

export interface CopilotMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  category?: 'negotiation' | 'general' | 'roadmap' | 'interview';
}

export interface AdminPredictionLog {
  id: string;
  userName: string;
  userRole: UserRole;
  jobTitle: string;
  location: string;
  predictedSalary: string;
  confidence: number;
  timestamp: string;
  status: 'Success' | 'Flagged' | 'Audited';
}

export interface AdminModelMetric {
  modelName: string;
  accuracy: number;
  mae: number;
  rmse: number;
  latencyMs: number;
  activeRequestsCount: number;
}
