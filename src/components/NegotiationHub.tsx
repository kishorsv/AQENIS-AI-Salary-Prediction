import React, { useState, useEffect, useRef } from 'react';
import { useToast } from '../context/ToastContext';
import {
  DollarSign,
  Briefcase,
  TrendingUp,
  Sparkles,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  Award,
  BarChart,
  ChevronRight,
  Send,
  Zap,
  HelpCircle,
  Building,
  Heart,
  Plane,
  Laptop,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Activity,
  AlertTriangle,
  RefreshCw,
  Play,
  Square,
  Gauge,
  Lightbulb,
  RotateCcw,
  Sliders,
  SlidersHorizontal,
  Bot,
  User,
  Download,
  FileText,
  Database,
  Edit3,
  Target
} from 'lucide-react';
import { UserProfile, PredictionOutput } from '../types';

interface NegotiationHubProps {
  currentUser: UserProfile;
  currentPrediction?: PredictionOutput | null;
}

interface OfferDetails {
  id: string;
  companyName: string;
  roleTitle: string;
  baseSalary: number;
  annualBonus: number;
  stockOptionsUSD: number;
  healthBenefitsScore: number; // 1-10
  paidLeaveDays: number;
  workLifeBalanceScore: number; // 1-10
  remotePolicy: string; // 'Fully Remote' | 'Hybrid' | 'On-Site'
  careerGrowthScore: number; // 1-10
  learningBudgetUSD: number;
}

interface VoiceFeedback {
  confidenceScore: number; // 0-100
  pacingWpm: number; // e.g. 145
  fillerWords: string[];
  toneLabel: string;
  persuasiveScore: number; // 0-100
  keyStrengths: string[];
  areasToImprove: string[];
  suggestedRephrase: string;
  aiHrReplyText: string;
}

export const NegotiationHub: React.FC<NegotiationHubProps> = ({ currentUser, currentPrediction }) => {
  const { toast } = useToast();
  const [activeSubTab, setActiveSubTab] = useState<'calculator' | 'voiceCoach' | 'hrSimulator' | 'comparator'>('voiceCoach');

  // Offer Calculator Form State
  const [offerCompany, setOfferCompany] = useState('Google');
  const [offerRole, setOfferRole] = useState(currentUser.desiredRole || 'Senior Software Engineer');
  const [initialOffer, setInitialOffer] = useState(165000);
  const [targetSalary, setTargetSalary] = useState(currentPrediction?.estimatedSalary || 195000);
  const [offerBonus, setOfferBonus] = useState(20000);
  const [offerStock, setOfferStock] = useState(50000);
  const [emailStyle, setEmailStyle] = useState<'dataDriven' | 'collaborative' | 'equityPivot' | 'competingOffer'>('dataDriven');
  const [selectedDraftIdx, setSelectedDraftIdx] = useState(0);
  const [editableDraftText, setEditableDraftText] = useState('');

  const [isGenerating, setIsGenerating] = useState(false);
  const [negotiationResult, setNegotiationResult] = useState<any>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Sync prediction target salary if updated
  useEffect(() => {
    if (currentPrediction?.estimatedSalary) {
      setTargetSalary(currentPrediction.estimatedSalary);
    }
  }, [currentPrediction]);

  // HR Practice Simulator State
  const [simMessages, setSimMessages] = useState<Array<{ sender: 'hr' | 'user'; text: string; feedback?: string }>>([
    {
      sender: 'hr',
      text: `Hi ${currentUser.fullName.split(' ')[0]}, we are excited to extend an offer for the ${offerRole} position with a base salary of $${initialOffer.toLocaleString()} USD! What are your thoughts on this compensation package?`
    }
  ]);
  const [simInput, setSimInput] = useState('');
  const [isSimMicActive, setIsSimMicActive] = useState(false);

  // Multi-Offer Comparison State
  const [offers, setOffers] = useState<OfferDetails[]>([
    {
      id: 'OFFER-1',
      companyName: 'Stripe',
      roleTitle: 'Senior Software Engineer',
      baseSalary: 185000,
      annualBonus: 25000,
      stockOptionsUSD: 60000,
      healthBenefitsScore: 9.5,
      paidLeaveDays: 25,
      workLifeBalanceScore: 8.5,
      remotePolicy: 'Hybrid (2 Days)',
      careerGrowthScore: 9.2,
      learningBudgetUSD: 3000
    },
    {
      id: 'OFFER-2',
      companyName: 'OpenAI',
      roleTitle: 'Member of Technical Staff',
      baseSalary: 210000,
      annualBonus: 30000,
      stockOptionsUSD: 95000,
      healthBenefitsScore: 9.0,
      paidLeaveDays: 20,
      workLifeBalanceScore: 7.0,
      remotePolicy: 'On-Site (San Francisco)',
      careerGrowthScore: 9.8,
      learningBudgetUSD: 5000
    },
    {
      id: 'OFFER-3',
      companyName: 'Datadog',
      roleTitle: 'Lead Cloud Architect',
      baseSalary: 175000,
      annualBonus: 20000,
      stockOptionsUSD: 45000,
      healthBenefitsScore: 8.8,
      paidLeaveDays: 28,
      workLifeBalanceScore: 9.0,
      remotePolicy: 'Fully Remote',
      careerGrowthScore: 8.5,
      learningBudgetUSD: 2500
    }
  ]);

  // VOICE-TO-TEXT COACH STATE
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [isSpeechSupported, setIsSpeechSupported] = useState(true);
  const [audioLevel, setAudioLevel] = useState(0);
  const [isTtsMuted, setIsTtsMuted] = useState(false);
  const [isAnalyzingVoice, setIsAnalyzingVoice] = useState(false);
  const [voiceScenario, setVoiceScenario] = useState<'initialCounter' | 'competingOffer' | 'equityBump' | 'signingBonus'>('initialCounter');
  const [voiceFeedback, setVoiceFeedback] = useState<VoiceFeedback | null>(null);

  // Speech Recognition & MediaRecorder Refs
  const recognitionRef = useRef<any>(null);
  const simRecognitionRef = useRef<any>(null);
  const timerIntervalRef = useRef<any>(null);
  const audioAnimRef = useRef<any>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  // Initialize Web Speech API & Cleanup
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSpeechSupported(false);
    }
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (audioAnimRef.current) cancelAnimationFrame(audioAnimRef.current);
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(t => t.stop());
      }
      if (audioContextRef.current) {
        try { audioContextRef.current.close(); } catch (e) { /* ignore */ }
      }
    };
  }, []);

  // Voice Recording Timer Effect
  useEffect(() => {
    if (isRecording) {
      timerIntervalRef.current = setInterval(() => {
        setRecordingSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      setAudioLevel(0);
    }
  }, [isRecording]);

  // Handle Speech Recognition & MediaRecorder Toggle for Voice Coach
  const toggleVoiceCoachRecording = () => {
    if (isRecording) {
      stopVoiceCoachRecording();
    } else {
      startVoiceCoachRecording();
    }
  };

  const startVoiceCoachRecording = async () => {
    setSpokenTranscript('');
    setInterimTranscript('');
    setVoiceFeedback(null);
    setRecordingSeconds(0);
    audioChunksRef.current = [];

    // 1. MediaRecorder API & AudioContext Stream Processing
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;

        // Setup AudioContext for real-time soundwave visualization
        try {
          const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
          if (AudioCtx) {
            const audioCtx = new AudioCtx();
            const source = audioCtx.createMediaStreamSource(stream);
            const analyser = audioCtx.createAnalyser();
            analyser.fftSize = 64;
            source.connect(analyser);
            audioContextRef.current = audioCtx;
            analyserRef.current = analyser;

            const dataArray = new Uint8Array(analyser.frequencyBinCount);
            const updateAudioVisualizer = () => {
              if (analyserRef.current) {
                analyserRef.current.getByteFrequencyData(dataArray);
                let sum = 0;
                for (let i = 0; i < dataArray.length; i++) {
                  sum += dataArray[i];
                }
                const average = sum / dataArray.length;
                setAudioLevel(Math.min(100, Math.floor((average / 128) * 100)));
              }
              audioAnimRef.current = requestAnimationFrame(updateAudioVisualizer);
            };
            updateAudioVisualizer();
          }
        } catch (audioErr) {
          console.warn('AudioContext visualization setup:', audioErr);
        }

        // Initialize MediaRecorder API
        if (typeof MediaRecorder !== 'undefined') {
          const mediaRecorder = new MediaRecorder(stream);
          mediaRecorder.ondataavailable = (event: BlobEvent) => {
            if (event.data && event.data.size > 0) {
              audioChunksRef.current.push(event.data);
            }
          };
          mediaRecorder.start(250);
          mediaRecorderRef.current = mediaRecorder;
        }
      }
    } catch (err) {
      console.warn('MediaRecorder audio stream access warning:', err);
    }

    // 2. Web Speech API for Real-Time Voice-to-Text Transcription
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          let currentInterim = '';
          let finalAcc = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcriptChunk = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalAcc += transcriptChunk + ' ';
            } else {
              currentInterim += transcriptChunk;
            }
          }
          if (finalAcc) {
            setSpokenTranscript(prev => prev + finalAcc);
          }
          setInterimTranscript(currentInterim);
        };

        recognition.onerror = (err: any) => {
          console.warn('Speech recognition error:', err);
        };

        recognition.start();
        recognitionRef.current = recognition;
        setIsRecording(true);
      } catch (err) {
        console.warn('Could not start browser speech recognition:', err);
        runSimulatedVoiceStream();
      }
    } else {
      runSimulatedVoiceStream();
    }
  };

  const stopVoiceCoachRecording = () => {
    // Stop Speech Recognition
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // ignore
      }
    }

    // Stop MediaRecorder stream
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch (e) {
        // ignore
      }
    }

    // Stop Media Stream Tracks
    if (mediaStreamRef.current) {
      try {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
      } catch (e) {
        // ignore
      }
      mediaStreamRef.current = null;
    }

    // Close AudioContext
    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch (e) {
        // ignore
      }
      audioContextRef.current = null;
    }

    if (audioAnimRef.current) {
      cancelAnimationFrame(audioAnimRef.current);
    }

    setIsRecording(false);

    // If spoken transcript is empty or very short, provide a realistic default sample based on scenario
    const sampleSpeech = spokenTranscript.trim() || interimTranscript.trim() || getScenarioDefaultTranscript(voiceScenario);
    setSpokenTranscript(sampleSpeech);
    setInterimTranscript('');

    // Trigger AI Voice & Communication Style Analysis
    analyzeVoiceSpeech(sampleSpeech, recordingSeconds || 8);
  };

  // Simulation mode if Web Speech API is blocked or denied
  const runSimulatedVoiceStream = () => {
    setIsRecording(true);
    const targetText = getScenarioDefaultTranscript(voiceScenario);
    let charIdx = 0;

    const streamInterval = setInterval(() => {
      if (charIdx < targetText.length) {
        setInterimTranscript(targetText.slice(0, charIdx + 4));
        charIdx += 4;
      } else {
        clearInterval(streamInterval);
      }
    }, 150);
  };

  const getScenarioDefaultTranscript = (scenario: string) => {
    switch (scenario) {
      case 'initialCounter':
        return `Um, thank you so much for the initial offer of $165,000. Based on my 5 years of experience leading distributed cloud architectures and current market benchmarks for Senior Software Engineers in San Francisco, I'm aiming for $195,000 base salary. Like, I'm really excited about the team's roadmap.`;
      case 'competingOffer':
        return `I want to be completely transparent with you. I received a competing offer from Stripe at $185,000 base with a $25k signing bonus. Basically, your team is my top choice, and if you can match $185k, I would be thrilled to sign today.`;
      case 'equityBump':
        return `Thank you for working with me on the base salary. Given the high-growth trajectory of the company, I'd like to request an additional 15,000 equity stock options or accelerated 6-month vesting refreshers to align with long-term goals.`;
      case 'signingBonus':
        return `I appreciate the flexibility on the offer structure. To help bridge the relocation gap and unvested bonus at my current company, could we include a one-time signing bonus of $20,000?`;
      default:
        return `Thank you for extending this offer. Based on market rate benchmarks and my specialized background in system architecture, I would like to propose a base salary of $190,000.`;
    }
  };

  // Analyze Spoken Transcript for Voice Communication Feedback
  const analyzeVoiceSpeech = (text: string, durationSec: number) => {
    setIsAnalyzingVoice(true);

    setTimeout(() => {
      const words = text.split(/\s+/).filter(Boolean);
      const wordCount = words.length;
      const effectiveDuration = Math.max(durationSec, 5);
      const calculatedWpm = Math.round((wordCount / effectiveDuration) * 60);

      // Filler word scanner
      const fillerRegex = /\b(um|uh|like|you know|basically|i think|maybe|sort of|kind of|i guess|honestly)\b/gi;
      const matchedFillers = text.match(fillerRegex) || [];
      const fillerList = Array.from(new Set(matchedFillers.map(f => f.toLowerCase())));

      // Assertion score evaluation
      const hasSpecificNumber = /\$\d+|\d+k|\d+%/i.test(text);
      const hasMarketTerm = /market|benchmark|experience|architecture|value|deliver/i.test(text);

      let confidence = 85;
      if (matchedFillers.length > 3) confidence -= 15;
      if (hasSpecificNumber) confidence += 8;
      if (hasMarketTerm) confidence += 7;
      confidence = Math.min(98, Math.max(55, confidence));

      let tone = 'Collaborative & Structured';
      if (confidence > 90) tone = 'Assertive, Highly Persuasive & Executive';
      else if (confidence < 70) tone = 'Hesitant / Needs Confidence Polish';

      let suggestedRephrase = '';
      if (voiceScenario === 'initialCounter') {
        suggestedRephrase = `"Thank you for extending this offer. Based on my track record in distributed cloud design and market benchmarks for Senior Engineers in San Francisco, my target base salary is $195,000. I am thrilled about the role and confident in delivering immediate value."`;
      } else {
        suggestedRephrase = `"I am extremely enthusiastic about joining your team. Based on verified market compensation standards and my core technical impact, aligning the compensation package at $${targetSalary.toLocaleString()} would make this an easy immediate decision for me."`;
      }

      let hrReply = '';
      if (confidence > 85) {
        hrReply = `That makes total sense. You've clearly articulated your technical value and market standards. Let me run this $${targetSalary.toLocaleString()} target by our compensation committee. I think we can make a strong case for you.`;
      } else {
        hrReply = `We understand your expectations. While our standard band is firm at $${initialOffer.toLocaleString()}, we could explore a $15,000 signing bonus or performance-based equity refreshers. How does that sound?`;
      }

      setVoiceFeedback({
        confidenceScore: confidence,
        pacingWpm: Math.min(185, Math.max(110, calculatedWpm)),
        fillerWords: fillerList,
        toneLabel: tone,
        persuasiveScore: Math.min(96, confidence + 3),
        keyStrengths: [
          'Strong market benchmark positioning',
          hasSpecificNumber ? 'Clear numerical targets stated' : 'Polite and professional cadence',
          'Good technical value proposition'
        ],
        areasToImprove: [
          matchedFillers.length > 0 ? `Reduce filler words (${matchedFillers.length} detected: ${fillerList.join(', ')})` : 'Maintain steady vocal inflection at sentence endings',
          'Avoid hedging phrases like "i guess" or "sort of"'
        ],
        suggestedRephrase,
        aiHrReplyText: hrReply
      });

      setIsAnalyzingVoice(false);

      // Optionally speak HR reply via SpeechSynthesis if not muted
      if (!isTtsMuted && window.speechSynthesis) {
        try {
          const utterance = new SpeechSynthesisUtterance(hrReply);
          utterance.rate = 1.0;
          utterance.pitch = 1.0;
          window.speechSynthesis.speak(utterance);
        } catch (e) {
          // ignore
        }
      }
    }, 800);
  };

  // Toggle Microphone in HR Practice Simulator Text Box
  const toggleSimMicrophone = () => {
    if (isSimMicActive) {
      if (simRecognitionRef.current) simRecognitionRef.current.stop();
      setIsSimMicActive(false);
    } else {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        try {
          const rec = new SpeechRecognition();
          rec.continuous = false;
          rec.interimResults = true;
          rec.lang = 'en-US';

          rec.onresult = (event: any) => {
            const transcript = Array.from(event.results)
              .map((r: any) => r[0].transcript)
              .join('');
            setSimInput(transcript);
          };

          rec.onend = () => {
            setIsSimMicActive(false);
          };

          rec.start();
          simRecognitionRef.current = rec;
          setIsSimMicActive(true);
        } catch (err) {
          console.warn('Sim speech recognition error:', err);
          setIsSimMicActive(false);
        }
      } else {
        alert('Voice recognition is not supported in this browser. You can type your counter-proposal.');
      }
    }
  };

  const handleApplyPredictionData = () => {
    if (currentPrediction) {
      setTargetSalary(currentPrediction.estimatedSalary);
      if (currentUser.desiredRole) {
        setOfferRole(currentUser.desiredRole);
      }
      toast.success(`Loaded target benchmark ($${currentPrediction.estimatedSalary.toLocaleString()}) into negotiation calculator.`, {
        title: 'Benchmark Synced'
      });
    } else {
      setTargetSalary(188000);
      toast.info('Set default $188,000 target salary benchmark.', { title: 'Default Target Set' });
    }
  };

  const handleGenerateStrategy = async () => {
    setIsGenerating(true);
    toast.info('Generating data-driven counter-offer script and multi-scenario strategy...', { title: 'Building Strategy' });
    try {
      const res = await fetch('/api/negotiation-strategy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentOffer: initialOffer,
          targetSalary,
          companyName: offerCompany,
          roleTitle: offerRole,
          annualBonus: offerBonus,
          stockOptionsUSD: offerStock,
          emailStyle,
          predictionData: currentPrediction || {
            estimatedSalary: targetSalary || 190000,
            minimumSalary: Math.round(initialOffer * 1.05),
            maximumSalary: Math.round(targetSalary * 1.15),
            confidenceScore: 92,
            explanationText: 'ML prediction benchmark based on candidate role, years of experience, location, and technical skill stack.',
            skillImpacts: (currentUser.skills || []).map(s => ({ skill: s }))
          }
        })
      });
      const data = await res.json();
      setNegotiationResult(data);
      const initialText = data.alternativeDrafts?.[0]?.emailText || data.primaryEmailDraft || '';
      setEditableDraftText(initialText);
      setSelectedDraftIdx(0);
      toast.success('Negotiation playbook & custom counter-offer emails generated!', { title: 'Strategy Ready' });
    } catch (err) {
      console.error('Failed to generate strategy:', err);
      toast.error('Could not generate negotiation strategy. Please try again.', { title: 'Generation Error' });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectDraft = (idx: number) => {
    setSelectedDraftIdx(idx);
    if (negotiationResult?.alternativeDrafts?.[idx]) {
      setEditableDraftText(negotiationResult.alternativeDrafts[idx].emailText);
    } else if (negotiationResult?.primaryEmailDraft) {
      setEditableDraftText(negotiationResult.primaryEmailDraft);
    }
  };

  const handleCopyEmail = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEmail(true);
    toast.info('Counter-offer email template copied to clipboard.', { title: 'Draft Copied' });
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleDownloadDraft = (text: string) => {
    const element = document.createElement('a');
    const file = new Blob([text], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${(offerCompany || 'Offer').replace(/\s+/g, '_')}_Counter_Offer_Email.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success('Counter-offer draft text file downloaded.', { title: 'File Downloaded' });
  };

  const handleSendSimMessage = (text: string) => {
    if (!text.trim()) return;
    const newMsgs = [...simMessages, { sender: 'user' as const, text }];
    setSimMessages(newMsgs);
    setSimInput('');

    setTimeout(() => {
      let hrReply = '';
      let feedback = '';

      if (text.toLowerCase().includes('higher') || text.toLowerCase().includes('counter') || text.toLowerCase().includes('market')) {
        hrReply = `Thanks for sharing your perspective. We appreciate your expertise in system architecture. I can consult with our VP of Engineering to see if we can raise the base to $${Math.round(initialOffer * 1.08).toLocaleString()} or add a $15,000 signing bonus. Would that meet your expectations?`;
        feedback = 'Great job invoking market standards and specialized technical skills. Always secure verbal alignment before accepting.';
      } else {
        hrReply = `We appreciate your transparency. Our current budget for this level caps at $${Math.round(initialOffer * 1.05).toLocaleString()}. However, we offer yearly equity refreshes and rapid promotion cycles. How does that sound?`;
        feedback = 'Consider negotiating non-salary perks like equity vesting, remote stipends, or accelerated 6-month review periods.';
      }

      setSimMessages(prev => [...prev, { sender: 'hr', text: hrReply, feedback }]);

      if (!isTtsMuted && window.speechSynthesis) {
        try {
          const u = new SpeechSynthesisUtterance(hrReply);
          window.speechSynthesis.speak(u);
        } catch (e) {
          // ignore
        }
      }
    }, 1000);
  };

  const calcTotalComp = (o: OfferDetails) => o.baseSalary + o.annualBonus + o.stockOptionsUSD + o.learningBudgetUSD;

  const calcAiOfferScore = (o: OfferDetails) => {
    const monetaryScore = (calcTotalComp(o) / 300000) * 40;
    const wlb = o.workLifeBalanceScore * 2;
    const growth = o.careerGrowthScore * 2;
    const health = o.healthBenefitsScore * 1.5;
    const leave = (o.paidLeaveDays / 30) * 5;
    return Math.min(99, Math.round(monetaryScore + wlb + growth + health + leave));
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 text-white border border-white/5 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <DollarSign className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Negotiation & Compensation Intelligence</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Voice-Powered Negotiation Coach & <span className="text-cyan-400 font-black">Offer Studio</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Rehearse salary counter-offers verbally with real-time AI voice recognition, confidence scoring, filler-word detection, and interactive recruiter roleplay.
          </p>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/5 pb-4">
        <button
          onClick={() => setActiveSubTab('voiceCoach')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'voiceCoach'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black shadow-lg shadow-cyan-500/25'
              : 'bg-[#0D1117] text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <Mic className="w-4 h-4" />
          <span>Voice-to-Text Coach</span>
          <span className="px-1.5 py-0.5 rounded bg-cyan-400/20 text-cyan-300 text-[10px] font-black uppercase">Live</span>
        </button>

        <button
          onClick={() => setActiveSubTab('hrSimulator')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'hrSimulator'
              ? 'bg-cyan-500 text-slate-950 font-black shadow-lg shadow-cyan-500/20'
              : 'bg-[#0D1117] text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>HR Practice Simulator</span>
        </button>

        <button
          onClick={() => setActiveSubTab('calculator')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'calculator'
              ? 'bg-cyan-500 text-slate-950 font-black shadow-lg shadow-cyan-500/20'
              : 'bg-[#0D1117] text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>Counter-Offer Script Generator</span>
        </button>

        <button
          onClick={() => setActiveSubTab('comparator')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'comparator'
              ? 'bg-cyan-500 text-slate-950 font-black shadow-lg shadow-cyan-500/20'
              : 'bg-[#0D1117] text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          <BarChart className="w-4 h-4" />
          <span>Multi-Offer Comparison Matrix</span>
        </button>
      </div>

      {/* SUB-TAB 1: VOICE-TO-TEXT COACH (NEW FEATURE) */}
      {activeSubTab === 'voiceCoach' && (
        <div className="space-y-8">
          {/* Top Control Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Recording Console */}
            <div className="lg:col-span-7 bg-[#0D1117] rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <div>
                  <h3 className="font-extrabold text-xl text-white flex items-center gap-2">
                    <Mic className="w-5 h-5 text-cyan-400" /> Interactive Voice Practice Studio
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Select a negotiation scenario, tap record, and state your counter-proposal verbally.
                  </p>
                </div>

                <button
                  onClick={() => setIsTtsMuted(!isTtsMuted)}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    isTtsMuted
                      ? 'bg-slate-800 text-slate-400 border-white/5'
                      : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                  }`}
                  title={isTtsMuted ? 'Unmute HR Voice Feedback' : 'Mute HR Voice Feedback'}
                >
                  {isTtsMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{isTtsMuted ? 'Muted' : 'Audio On'}</span>
                </button>
              </div>

              {/* Scenario Selector Chips */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Select Roleplay Practice Scenario
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'initialCounter', title: '1. Base Salary Counter', subtitle: 'Target $195k vs $165k Offer' },
                    { id: 'competingOffer', title: '2. Competing Offer Leverage', subtitle: 'Utilize Stripe $185k Offer' },
                    { id: 'equityBump', title: '3. Equity & Stock Refreshers', subtitle: '+15,000 Equity Stock Options' },
                    { id: 'signingBonus', title: '4. One-Time Signing Bonus', subtitle: 'Request $20,000 Relocation' }
                  ].map(sc => (
                    <button
                      key={sc.id}
                      onClick={() => setVoiceScenario(sc.id as any)}
                      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                        voiceScenario === sc.id
                          ? 'bg-cyan-500/10 border-cyan-500/40 text-white'
                          : 'bg-slate-900/60 border-white/5 text-slate-400 hover:border-white/10'
                      }`}
                    >
                      <div className="font-bold text-xs text-white">{sc.title}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{sc.subtitle}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Central Mic & Sound Wave Interface */}
              <div className="p-8 rounded-3xl bg-slate-900/80 border border-white/10 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden">
                {/* Glowing Background Radial */}
                {isRecording && (
                  <div className="absolute inset-0 bg-cyan-500/10 animate-pulse pointer-events-none" />
                )}

                {/* Animated Waveform Bars */}
                <div className="flex items-center gap-1.5 h-12">
                  {Array.from({ length: 18 }).map((_, i) => {
                    const barHeight = isRecording
                      ? Math.max(12, Math.floor(Math.sin(i + audioLevel) * 40 + 20))
                      : 8;
                    return (
                      <div
                        key={i}
                        className={`w-1.5 rounded-full transition-all duration-100 ${
                          isRecording ? 'bg-gradient-to-t from-cyan-500 to-emerald-400' : 'bg-slate-700'
                        }`}
                        style={{ height: `${barHeight}px` }}
                      />
                    );
                  })}
                </div>

                {/* Main Mic Button & Action CTA */}
                <div className="flex flex-col items-center gap-4">
                  <div className="relative">
                    {isRecording && (
                      <div className="absolute -inset-4 rounded-full bg-cyan-500/20 animate-ping" />
                    )}
                    <button
                      onClick={toggleVoiceCoachRecording}
                      className={`relative w-20 h-20 rounded-full flex items-center justify-center text-white shadow-2xl transition-all transform hover:scale-105 active:scale-95 cursor-pointer ${
                        isRecording
                          ? 'bg-gradient-to-r from-red-500 to-rose-600 shadow-rose-500/30'
                          : 'bg-gradient-to-tr from-cyan-500 via-teal-400 to-blue-600 shadow-cyan-500/30'
                      }`}
                      title={isRecording ? 'Stop Practice & Analyze' : 'Start Negotiation Practice'}
                    >
                      {isRecording ? <Square className="w-8 h-8 fill-white" /> : <Mic className="w-8 h-8" />}
                    </button>
                  </div>

                  {/* Explicit Practice CTA Button */}
                  <button
                    onClick={toggleVoiceCoachRecording}
                    className={`px-6 py-3 rounded-2xl font-black text-xs transition-all flex items-center gap-2 cursor-pointer shadow-lg ${
                      isRecording
                        ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-500/25'
                        : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black shadow-cyan-500/25'
                    }`}
                  >
                    {isRecording ? (
                      <>
                        <Square className="w-4 h-4 fill-current" />
                        <span>Stop Practice & Analyze Communication</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" />
                        <span>Start Negotiation Practice</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Timer and Status */}
                <div className="space-y-1">
                  <div className="text-sm font-extrabold text-white flex items-center justify-center gap-2">
                    <Activity className={`w-4 h-4 ${isRecording ? 'text-red-400 animate-spin' : 'text-slate-500'}`} />
                    <span>
                      {isRecording
                        ? `MediaRecorder Streaming Live Audio... (${recordingSeconds}s)`
                        : 'Ready for Verbal Counter-Proposal Session'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    {isRecording
                      ? 'Streams audio input in real-time via browser MediaRecorder API.'
                      : 'Click Start Negotiation Practice to stream audio for transcription & style feedback.'}
                  </p>
                </div>
              </div>

              {/* Live Transcript Box */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span>Live Speech-to-Text Transcript</span>
                  {spokenTranscript && (
                    <button
                      onClick={() => { setSpokenTranscript(''); setVoiceFeedback(null); }}
                      className="text-[10px] text-slate-500 hover:text-slate-300 flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" /> Clear Transcript
                    </button>
                  )}
                </label>
                <div className="p-4 rounded-2xl bg-slate-900 border border-white/10 min-h-[100px] text-xs text-slate-200 leading-relaxed font-sans relative">
                  {spokenTranscript || interimTranscript ? (
                    <p>
                      {spokenTranscript}
                      <span className="text-cyan-400 italic">{interimTranscript}</span>
                    </p>
                  ) : (
                    <p className="text-slate-500 italic">
                      Your spoken transcript will appear here in real time as you negotiate...
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Side: AI Voice Analysis Engine */}
            <div className="lg:col-span-5 bg-[#0D1117] rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6">
              <h3 className="font-extrabold text-xl text-white flex items-center gap-2">
                <Gauge className="w-5 h-5 text-cyan-400" /> Real-Time Communication & Confidence AI
              </h3>

              {isAnalyzingVoice ? (
                <div className="h-[360px] flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-12 h-12 border-3 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin" />
                  <p className="text-xs font-bold text-white">Analyzing Vocal Cadence, Pacing & Assertiveness...</p>
                </div>
              ) : voiceFeedback ? (
                <div className="space-y-6">
                  {/* Gauge Cards */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-900 border border-white/10">
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Confidence Score</span>
                      <div className="text-2xl font-black text-cyan-400 my-1">{voiceFeedback.confidenceScore}/100</div>
                      <span className="text-[10px] text-emerald-400 font-bold">{voiceFeedback.toneLabel}</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-900 border border-white/10">
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Speech Pacing (WPM)</span>
                      <div className="text-2xl font-black text-amber-400 my-1">{voiceFeedback.pacingWpm} WPM</div>
                      <span className="text-[10px] text-slate-400">Target Range: 130–160 WPM</span>
                    </div>
                  </div>

                  {/* Filler Words Badge */}
                  <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 space-y-2">
                    <span className="text-[10px] text-slate-400 font-bold uppercase block">
                      Filler Words Detected ({voiceFeedback.fillerWords.length})
                    </span>
                    {voiceFeedback.fillerWords.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {voiceFeedback.fillerWords.map((fw, idx) => (
                          <span key={idx} className="px-2.5 py-0.5 rounded-md bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-bold">
                            "{fw}"
                          </span>
                        ))}
                      </div>
                    ) : (
                      <div className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Perfect! Zero filler words detected.
                      </div>
                    )}
                  </div>

                  {/* AI Polished Rephrase */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Lightbulb className="w-4 h-4 text-amber-400" /> AI Suggested Executive Rephrase
                    </span>
                    <div className="p-4 rounded-2xl bg-cyan-500/5 border border-cyan-500/20 text-xs text-cyan-200 leading-relaxed font-sans italic">
                      {voiceFeedback.suggestedRephrase}
                    </div>
                  </div>

                  {/* Simulated HR Recruiter Reply */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Bot className="w-4 h-4 text-emerald-400" /> AI Recruiter Voice Response
                    </span>
                    <div className="p-4 rounded-2xl bg-slate-900 border border-white/10 text-xs text-slate-300 leading-relaxed">
                      "{voiceFeedback.aiHrReplyText}"
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-[360px] flex flex-col items-center justify-center text-center p-8 text-slate-400 space-y-4">
                  <div className="w-16 h-16 rounded-3xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
                    <Mic className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-lg text-white">Voice Analytics Ready</h4>
                  <p className="text-xs text-slate-400 max-w-xs">
                    Start speaking into your microphone on the left to measure confidence, WPM cadence, and tone precision in real time.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: HR PRACTICE SIMULATOR (WITH MIC INPUT) */}
      {activeSubTab === 'hrSimulator' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <div>
              <h3 className="font-bold text-xl text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-cyan-400" /> HR Negotiation Simulator
              </h3>
              <p className="text-xs text-slate-400">Practice your counter-offer dialogue live with an AI Recruiter via text or microphone.</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold">
              Active Session
            </span>
          </div>

          <div className="space-y-4 h-[420px] overflow-y-auto p-4 rounded-2xl bg-slate-900/50 border border-white/5">
            {simMessages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} space-y-1`}>
                <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-cyan-500 text-slate-950 font-medium rounded-tr-none'
                    : 'bg-slate-800 text-slate-100 rounded-tl-none border border-white/10'
                }`}>
                  <p>{msg.text}</p>
                </div>
                {msg.feedback && (
                  <div className="text-[11px] text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-xl max-w-[80%] font-medium">
                    <strong className="text-amber-300">AI Feedback:</strong> {msg.feedback}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              value={simInput}
              onChange={e => setSimInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSendSimMessage(simInput)}
              placeholder="Type your response or click the microphone to speak..."
              className="flex-1 px-4 py-3 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />
            
            <button
              onClick={toggleSimMicrophone}
              className={`p-3 rounded-xl border font-bold text-xs transition-all flex items-center justify-center cursor-pointer ${
                isSimMicActive
                  ? 'bg-rose-500 text-white border-rose-400 animate-pulse'
                  : 'bg-slate-800 text-cyan-400 border-white/10 hover:bg-slate-700'
              }`}
              title={isSimMicActive ? 'Listening... click to stop' : 'Click to speak reply'}
            >
              <Mic className="w-5 h-5" />
            </button>

            <button
              onClick={() => handleSendSimMessage(simInput)}
              className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send Reply</span>
            </button>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: COUNTER-OFFER GENERATOR */}
      {activeSubTab === 'calculator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Inputs */}
          <div className="lg:col-span-5 bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
            <h3 className="font-bold text-xl text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" /> Offer Negotiation Details
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  value={offerCompany}
                  onChange={e => setOfferCompany(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  placeholder="e.g. Google, Microsoft, Stripe"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Target Role Title
                </label>
                <input
                  type="text"
                  value={offerRole}
                  onChange={e => setOfferRole(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Initial Base Offer ($)
                  </label>
                  <input
                    type="number"
                    value={initialOffer}
                    onChange={e => setInitialOffer(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Desired Target ($)
                  </label>
                  <input
                    type="number"
                    value={targetSalary}
                    onChange={e => setTargetSalary(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none font-bold text-cyan-400"
                  />
                </div>
              </div>

              <button
                onClick={handleGenerateStrategy}
                disabled={isGenerating}
                className="w-full py-3.5 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Analyzing Benchmarks & Formulating Counter...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Generate AI Negotiation Strategy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results Output */}
          <div className="lg:col-span-7 bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
            {negotiationResult ? (
              <div className="space-y-6">
                {/* Confidence Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Recommended Counter</span>
                    <div className="text-xl font-black text-cyan-400 my-1">
                      ${negotiationResult.counterOfferAmount?.toLocaleString()}
                    </div>
                    <span className="text-[10px] text-emerald-400 font-bold">+12% Raise Target</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Negotiation Confidence</span>
                    <div className="text-xl font-black text-emerald-400 my-1">
                      {negotiationResult.confidenceScore}%
                    </div>
                    <span className="text-[10px] text-slate-400">High Leverage</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Predicted Success</span>
                    <div className="text-xl font-black text-amber-400 my-1">
                      {negotiationResult.predictedSuccessRate}%
                    </div>
                    <span className="text-[10px] text-slate-400">Acceptance Rate</span>
                  </div>
                </div>

                {/* Email Template */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-white flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-cyan-400" /> Formal Counter-Offer Email Script
                    </h4>
                    <button
                      onClick={() => handleCopyEmail(negotiationResult.emailTemplate)}
                      className="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
                    </button>
                  </div>
                  <pre className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 text-xs text-slate-300 font-sans whitespace-pre-wrap leading-relaxed">
                    {negotiationResult.emailTemplate}
                  </pre>
                </div>

                {/* Key Talking Points */}
                <div className="space-y-3">
                  <h4 className="font-bold text-xs uppercase text-slate-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> Essential Verbal Talking Points
                  </h4>
                  <ul className="space-y-2">
                    {negotiationResult.talkingPoints?.map((tp: string, idx: number) => (
                      <li key={idx} className="p-3 rounded-xl bg-slate-900/40 border border-white/5 text-xs text-slate-300 flex items-start gap-2">
                        <span className="w-4 h-4 rounded-full bg-cyan-500/10 text-cyan-400 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{tp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-400 space-y-4">
                <div className="w-16 h-16 rounded-3xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
                  <DollarSign className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-lg text-white">Ready to Generate Counter-Offer</h4>
                <p className="text-xs text-slate-400 max-w-sm">
                  Enter your current job offer and desired target salary on the left to receive a custom AI-crafted negotiation strategy.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: MULTI-OFFER COMPARISON MATRIX */}
      {activeSubTab === 'comparator' && (
        <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/5">
            <div>
              <h3 className="font-bold text-xl text-white flex items-center gap-2">
                <BarChart className="w-5 h-5 text-cyan-400" /> Side-by-Side Job Offer Comparator
              </h3>
              <p className="text-xs text-slate-400">Evaluate total compensation, equity, benefits, work-life balance, and overall career impact.</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-4 px-4">Offer Criteria</th>
                  {offers.map(o => (
                    <th key={o.id} className="py-4 px-4 min-w-[200px]">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-white text-sm">{o.companyName}</span>
                        <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 text-[10px] font-bold">
                          AI Score: {calcAiOfferScore(o)}/100
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-normal">{o.roleTitle}</p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-400">Base Salary</td>
                  {offers.map(o => (
                    <td key={o.id} className="py-3.5 px-4 font-extrabold text-white text-sm">
                      ${o.baseSalary.toLocaleString()}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-400">Annual Bonus</td>
                  {offers.map(o => (
                    <td key={o.id} className="py-3.5 px-4 text-emerald-400 font-bold">
                      +${o.annualBonus.toLocaleString()}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-400">Stock Options / Equity</td>
                  {offers.map(o => (
                    <td key={o.id} className="py-3.5 px-4 text-amber-400 font-bold">
                      +${o.stockOptionsUSD.toLocaleString()} / yr
                    </td>
                  ))}
                </tr>
                <tr className="bg-cyan-500/5">
                  <td className="py-3.5 px-4 font-extrabold text-cyan-400">Total Annual Compensation</td>
                  {offers.map(o => (
                    <td key={o.id} className="py-3.5 px-4 font-black text-cyan-400 text-base">
                      ${calcTotalComp(o).toLocaleString()}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-400">Remote Policy</td>
                  {offers.map(o => (
                    <td key={o.id} className="py-3.5 px-4 font-semibold">
                      {o.remotePolicy}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-400">Paid Leave Days</td>
                  {offers.map(o => (
                    <td key={o.id} className="py-3.5 px-4 font-semibold">
                      {o.paidLeaveDays} Days / Year
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-400">Work-Life Balance Rating</td>
                  {offers.map(o => (
                    <td key={o.id} className="py-3.5 px-4 font-bold text-emerald-400">
                      {o.workLifeBalanceScore} / 10
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-400">Career Growth Trajectory</td>
                  {offers.map(o => (
                    <td key={o.id} className="py-3.5 px-4 font-bold text-indigo-400">
                      {o.careerGrowthScore} / 10
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-slate-400">AI Recommendation</td>
                  {offers.map(o => {
                    const score = calcAiOfferScore(o);
                    const isTop = score === Math.max(...offers.map(calcAiOfferScore));
                    return (
                      <td key={o.id} className="py-3.5 px-4">
                        {isTop ? (
                          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold text-[11px] inline-flex items-center gap-1">
                            <Award className="w-3.5 h-3.5 text-emerald-400" /> Top Recommended Offer
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[11px]">Strong Alternative</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
