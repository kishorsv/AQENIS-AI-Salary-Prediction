import React, { useState } from 'react';
import { AdminPredictionLog, AdminModelMetric } from '../types';
import {
  ShieldCheck,
  Activity,
  Cpu,
  Database,
  SlidersHorizontal,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Search,
  Users,
  Eye
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const [modelMetrics, setModelMetrics] = useState<AdminModelMetric[]>([
    { modelName: 'XGBoost v2.4', accuracy: 94.2, mae: 3850, rmse: 5120, latencyMs: 14, activeRequestsCount: 1420 },
    { modelName: 'LightGBM v3.8', accuracy: 92.8, mae: 4120, rmse: 5480, latencyMs: 11, activeRequestsCount: 1180 },
    { modelName: 'Random Forest Regressor', accuracy: 89.5, mae: 4950, rmse: 6200, latencyMs: 18, activeRequestsCount: 940 },
    { modelName: 'CatBoost v1.2', accuracy: 91.4, mae: 4300, rmse: 5610, latencyMs: 16, activeRequestsCount: 880 },
    { modelName: 'Deep Neural Net (PyTorch)', accuracy: 88.9, mae: 5100, rmse: 6450, latencyMs: 28, activeRequestsCount: 650 },
    { modelName: 'Gradient Boosting Ensemble', accuracy: 90.1, mae: 4600, rmse: 5890, latencyMs: 15, activeRequestsCount: 420 },
  ]);

  const [predictionLogs, setPredictionLogs] = useState<AdminPredictionLog[]>([
    { id: 'LOG-9401', userName: 'Kishor SV', userRole: 'Administrator', jobTitle: 'Senior Software Engineer', location: 'San Francisco, US', predictedSalary: '$165,000 USD', confidence: 94, timestamp: '10 mins ago', status: 'Success' },
    { id: 'LOG-9402', userName: 'Sarah Jenkins', userRole: 'Premium User', jobTitle: 'AI / LLM Specialist', location: 'London, UK', predictedSalary: '£115,000 GBP', confidence: 92, timestamp: '22 mins ago', status: 'Success' },
    { id: 'LOG-9403', userName: 'Rahul Sharma', userRole: 'Registered User', jobTitle: 'Full Stack Developer', location: 'Bangalore, IN', predictedSalary: '₹28,50,000 INR', confidence: 88, timestamp: '45 mins ago', status: 'Success' },
    { id: 'LOG-9404', userName: 'Alex Mercer', userRole: 'Guest', jobTitle: 'DevOps Engineer', location: 'Berlin, DE', predictedSalary: '€92,000 EUR', confidence: 91, timestamp: '1 hour ago', status: 'Audited' },
  ]);

  const [geminiEnabled, setGeminiEnabled] = useState(true);
  const [xgboostEnabled, setXgboostEnabled] = useState(true);
  const [colEngineEnabled, setColEngineEnabled] = useState(true);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-[#0D1117] p-8 text-white border border-white/5 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>Administrator Control Center</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            ML Infrastructure & <span className="text-cyan-400">Audit Dashboard</span>
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Monitor model drift, cross-validation metrics, server latency, prediction logs, feature toggles, and security audit events.
          </p>
        </div>
      </div>

      {/* Model Performance Cards */}
      <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-white/5">
          <h3 className="font-bold text-xl text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-cyan-400" /> ML Model Performance Metrics
          </h3>
          <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
            ● 6 Active Ensembles
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modelMetrics.map(m => (
            <div key={m.modelName} className="p-5 rounded-2xl border border-white/10 bg-slate-900/40 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-sm text-white">{m.modelName}</h4>
                <span className="text-xs font-bold text-emerald-400">{m.accuracy}% Acc</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 pt-2 border-t border-white/5">
                <div>MAE: <strong className="text-white">${m.mae}</strong></div>
                <div>RMSE: <strong className="text-white">${m.rmse}</strong></div>
                <div>Latency: <strong className="text-cyan-400">{m.latencyMs} ms</strong></div>
                <div>Inferences: <strong className="text-indigo-400">{m.activeRequestsCount}</strong></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature Toggles */}
      <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
        <h3 className="font-bold text-xl text-white flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-indigo-400" /> Feature Management & Model Toggles
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl border border-white/10 bg-slate-900/40 flex items-center justify-between">
            <div>
              <h4 className="font-bold text-sm text-white">Server Gemini AI Engine</h4>
              <p className="text-xs text-slate-400">Refines explanation and insights</p>
            </div>
            <input
              type="checkbox"
              checked={geminiEnabled}
              onChange={e => setGeminiEnabled(e.target.checked)}
              className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
            />
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-slate-900/40 flex items-center justify-between">
            <div>
              <h4 className="font-bold text-sm text-white">XGBoost Heavy Weights</h4>
              <p className="text-xs text-slate-400">28% weight allocation</p>
            </div>
            <input
              type="checkbox"
              checked={xgboostEnabled}
              onChange={e => setXgboostEnabled(e.target.checked)}
              className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
            />
          </div>

          <div className="p-5 rounded-2xl border border-white/10 bg-slate-900/40 flex items-center justify-between">
            <div>
              <h4 className="font-bold text-sm text-white">Cost of Living Engine</h4>
              <p className="text-xs text-slate-400">Purchasing power parity</p>
            </div>
            <input
              type="checkbox"
              checked={colEngineEnabled}
              onChange={e => setColEngineEnabled(e.target.checked)}
              className="w-5 h-5 accent-cyan-400 rounded cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Prediction Audit Logs */}
      <div className="bg-[#0D1117] rounded-3xl border border-white/5 p-6 sm:p-8 shadow-2xl space-y-6">
        <h3 className="font-bold text-xl text-white flex items-center gap-2">
          <Database className="w-5 h-5 text-emerald-400" /> Recent Prediction Logs & Audit Trail
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/5 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Log ID</th>
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Job Title</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Predicted Value</th>
                <th className="py-3 px-4">Confidence</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              {predictionLogs.map(log => (
                <tr key={log.id} className="hover:bg-slate-900/40">
                  <td className="py-3.5 px-4 font-mono font-bold text-cyan-400">{log.id}</td>
                  <td className="py-3.5 px-4 font-semibold text-white">{log.userName} ({log.userRole})</td>
                  <td className="py-3.5 px-4">{log.jobTitle}</td>
                  <td className="py-3.5 px-4">{log.location}</td>
                  <td className="py-3.5 px-4 font-extrabold text-white">{log.predictedSalary}</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-400">{log.confidence}%</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
