import React, { useEffect, useState } from 'react';
import type { SnackbarType } from '../store/useUIStore';


interface Props {
  isVisible: boolean;
  message: string;
  type: SnackbarType;
  onClose: () => void;
}

const Snackbar: React.FC<Props> = ({ isVisible, message, type, onClose }) => {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (isVisible) {
      setProgress(100);
      const duration = 3000; // ၃ စက္ကန့် ထားပေးထားပါတယ်
      const interval = 10;
      
      const timer = setTimeout(() => onClose(), duration);
      
      const progressTimer = setInterval(() => {
        setProgress((prev) => Math.max(0, prev - (interval / duration) * 100));
      }, interval);

      return () => {
        clearTimeout(timer);
        clearInterval(progressTimer);
      };
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const themes = {
    success: {
      bg: 'bg-white',
      border: 'border-emerald-500',
      text: 'text-gray-800',
      iconBg: 'bg-emerald-500',
      progress: 'bg-emerald-500',
      icon: <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    },
    error: {
      bg: 'bg-white',
      border: 'border-rose-500',
      text: 'text-gray-800',
      iconBg: 'bg-rose-500',
      progress: 'bg-rose-500',
      icon: <path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    },
    info: {
      bg: 'bg-white',
      border: 'border-blue-500',
      text: 'text-gray-800',
      iconBg: 'bg-blue-500',
      progress: 'bg-blue-500',
      icon: <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    },
    warning: {
      bg: 'bg-white',
      border: 'border-amber-500', // Warning အတွက် အသုံးများတဲ့ အဝါရောင်ရင့်ရင့်
      text: 'text-gray-800',
      iconBg: 'bg-amber-500',
      progress: 'bg-amber-500',
      icon: (
        <path 
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
        />
      )
    },
  };

  const theme = themes[type];

  return (
    <div className="fixed bottom-6 right-6 z-9999 animate-in slide-in-from-right-full fade-in duration-300">
      <div className={`
        ${theme.bg} relative overflow-hidden flex items-center gap-4 px-4 py-3 
        rounded-2xl border-l-4 ${theme.border} shadow-[0_8px_30px_rgb(0,0,0,0.12)] 
        min-w-[320px] max-w-100
      `}>
        
        {/* Left Icon with Circle Background */}
        <div className={`${theme.iconBg} p-2 rounded-full text-white shadow-sm`}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            {theme.icon}
          </svg>
        </div>

        {/* Message Content */}
        <div className="flex-1">
          <p className="text-[13px] font-semibold text-gray-500 uppercase tracking-wider mb-0.5">
            {type}
          </p>
          <p className={`${theme.text} text-[14px] font-medium leading-snug`}>
            {message}
          </p>
        </div>

        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="hover:bg-gray-100 p-1.5 rounded-lg transition-colors text-gray-400 hover:text-gray-600"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Progress Bar (Bottom) */}
        <div className="absolute bottom-0 left-0 h-0.75 bg-gray-100 w-full">
          <div 
            className={`h-full ${theme.progress} transition-all duration-10 linear`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default Snackbar;