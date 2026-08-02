import React from 'react';
import { UserProfile, UserRole } from '../types';
import { useToast } from '../context/ToastContext';
import {
  X,
  User,
  Mail,
  Briefcase,
  MapPin,
  GraduationCap,
  Github,
  Globe,
  DollarSign,
  Save,
  CheckCircle2
} from 'lucide-react';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  setCurrentUser: React.Dispatch<React.SetStateAction<UserProfile>>;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  setCurrentUser
}) => {
  const { toast } = useToast();

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Your profile expectations and location settings have been updated successfully.', {
      title: 'Profile Updated'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0D1117] rounded-3xl border border-white/10 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500 text-slate-950 font-black flex items-center justify-center text-lg">
              {currentUser.fullName.charAt(0)}
            </div>
            <div>
              <h3 className="font-extrabold text-xl text-white">User Profile Settings</h3>
              <p className="text-xs text-slate-400">Manage your profile, target expectations, and linked accounts</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={currentUser.fullName}
                onChange={e => setCurrentUser({ ...currentUser, fullName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Email
              </label>
              <input
                type="email"
                value={currentUser.email}
                onChange={e => setCurrentUser({ ...currentUser, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Current Job Title
              </label>
              <input
                type="text"
                value={currentUser.currentRole}
                onChange={e => setCurrentUser({ ...currentUser, currentRole: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Desired Target Role
              </label>
              <input
                type="text"
                value={currentUser.desiredRole}
                onChange={e => setCurrentUser({ ...currentUser, desiredRole: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Country
              </label>
              <input
                type="text"
                value={currentUser.country}
                onChange={e => setCurrentUser({ ...currentUser, country: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                City
              </label>
              <input
                type="text"
                value={currentUser.city}
                onChange={e => setCurrentUser({ ...currentUser, city: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                GitHub Username
              </label>
              <input
                type="text"
                value={currentUser.githubUsername || ''}
                onChange={e => setCurrentUser({ ...currentUser, githubUsername: e.target.value })}
                placeholder="e.g. octocat"
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Expected Target Salary (USD)
              </label>
              <input
                type="number"
                value={currentUser.expectedSalary || 160000}
                onChange={e => setCurrentUser({ ...currentUser, expectedSalary: Number(e.target.value) })}
                className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-slate-900 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-white/10 text-slate-300 text-xs font-bold hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
