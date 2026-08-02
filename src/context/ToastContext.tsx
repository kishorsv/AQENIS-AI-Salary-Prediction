import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  X,
  Sparkles
} from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastOptions {
  title?: string;
  duration?: number;
  actionLabel?: string;
  onAction?: () => void;
}

export interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
  title?: string;
  duration: number;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastContextValue {
  toasts: ToastItem[];
  addToast: (type: ToastType, message: string, options?: ToastOptions) => string;
  removeToast: (id: string) => void;
  toast: {
    success: (message: string, options?: ToastOptions) => string;
    error: (message: string, options?: ToastOptions) => string;
    info: (message: string, options?: ToastOptions) => string;
    warning: (message: string, options?: ToastOptions) => string;
  };
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (type: ToastType, message: string, options?: ToastOptions) => {
      const id = 'toast_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
      const duration = options?.duration ?? 4500;

      const newToast: ToastItem = {
        id,
        type,
        message,
        title: options?.title,
        duration,
        actionLabel: options?.actionLabel,
        onAction: options?.onAction
      };

      setToasts((prev) => [...prev.slice(-4), newToast]); // Limit to max 5 visible toasts

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }

      return id;
    },
    [removeToast]
  );

  const toast = {
    success: (message: string, options?: ToastOptions) => addToast('success', message, options),
    error: (message: string, options?: ToastOptions) => addToast('error', message, options),
    info: (message: string, options?: ToastOptions) => addToast('info', message, options),
    warning: (message: string, options?: ToastOptions) => addToast('warning', message, options)
  };

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast, toast }}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextValue => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

// UI Component for rendering toast list
interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 max-w-md w-[calc(100vw-2.5rem)] pointer-events-none font-['Inter',sans-serif]">
      {toasts.map((item) => (
        <ToastCard key={item.id} item={item} onDismiss={onDismiss} />
      ))}
    </div>
  );
};

interface ToastCardProps {
  item: ToastItem;
  onDismiss: (id: string) => void;
}

const ToastCard: React.FC<ToastCardProps> = ({ item, onDismiss }) => {
  const [isClosing, setIsClosing] = useState(false);

  const handleDismiss = () => {
    setIsClosing(true);
    setTimeout(() => {
      onDismiss(item.id);
    }, 200);
  };

  // Theme styling based on toast type
  const getTypeStyles = () => {
    switch (item.type) {
      case 'success':
        return {
          border: 'border-emerald-500/40',
          bg: 'bg-[#0B1713]/90 backdrop-blur-xl',
          glow: 'shadow-[0_0_25px_rgba(16,185,129,0.2)]',
          iconBg: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
          icon: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
          progressBg: 'bg-emerald-500',
          titleColor: 'text-emerald-300'
        };
      case 'error':
        return {
          border: 'border-rose-500/40',
          bg: 'bg-[#1A0B0E]/90 backdrop-blur-xl',
          glow: 'shadow-[0_0_25px_rgba(244,63,94,0.2)]',
          iconBg: 'bg-rose-500/20 text-rose-400 border border-rose-500/30',
          icon: <XCircle className="w-5 h-5 text-rose-400 shrink-0" />,
          progressBg: 'bg-rose-500',
          titleColor: 'text-rose-300'
        };
      case 'warning':
        return {
          border: 'border-amber-500/40',
          bg: 'bg-[#17130B]/90 backdrop-blur-xl',
          glow: 'shadow-[0_0_25px_rgba(245,158,11,0.2)]',
          iconBg: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
          icon: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />,
          progressBg: 'bg-amber-500',
          titleColor: 'text-amber-300'
        };
      case 'info':
      default:
        return {
          border: 'border-cyan-500/40',
          bg: 'bg-[#09111C]/90 backdrop-blur-xl',
          glow: 'shadow-[0_0_25px_rgba(6,182,212,0.2)]',
          iconBg: 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30',
          icon: <Info className="w-5 h-5 text-cyan-400 shrink-0" />,
          progressBg: 'bg-cyan-400',
          titleColor: 'text-cyan-300'
        };
    }
  };

  const style = getTypeStyles();

  return (
    <div
      className={`pointer-events-auto relative overflow-hidden rounded-2xl border ${style.border} ${style.bg} ${style.glow} p-4 text-white shadow-2xl transition-all duration-300 ${
        isClosing ? 'opacity-0 translate-x-10 scale-95' : 'animate-slideInRight opacity-100 translate-x-0'
      }`}
    >
      <div className="flex items-start gap-3.5">
        <div className={`p-2 rounded-xl ${style.iconBg} flex items-center justify-center`}>
          {style.icon}
        </div>

        <div className="flex-1 min-w-0 pr-2">
          {item.title && (
            <h5 className={`font-bold text-sm tracking-tight ${style.titleColor} mb-0.5 flex items-center gap-1.5`}>
              <span>{item.title}</span>
            </h5>
          )}
          <p className="text-xs text-slate-200 leading-relaxed font-medium break-words">
            {item.message}
          </p>

          {item.actionLabel && (
            <button
              onClick={() => {
                if (item.onAction) item.onAction();
                handleDismiss();
              }}
              className="mt-2.5 px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white border border-white/20 transition-all cursor-pointer flex items-center gap-1"
            >
              <span>{item.actionLabel}</span>
            </button>
          )}
        </div>

        <button
          onClick={handleDismiss}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          title="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Subtle Progress Bar */}
      {item.duration > 0 && (
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10 overflow-hidden">
          <div
            className={`h-full ${style.progressBg} transition-all ease-linear`}
            style={{
              animation: `toastProgress ${item.duration}ms linear forwards`
            }}
          />
        </div>
      )}
    </div>
  );
};
