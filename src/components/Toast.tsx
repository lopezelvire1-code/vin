import React from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center space-x-3 bg-[#1C0D11]/95 border border-[#C9A227]/40 text-[#F8F1E7] px-5 py-4 rounded-xl shadow-2xl backdrop-blur-md transition-all duration-300 animate-slide-up max-w-md">
      {type === 'success' ? (
        <CheckCircle className="w-6 h-6 text-[#C9A227] flex-shrink-0" />
      ) : (
        <XCircle className="w-6 h-6 text-red-400 flex-shrink-0" />
      )}
      <p className="text-sm font-medium leading-snug">{message}</p>
      <button 
        onClick={onClose}
        className="text-[#EAE1D3]/60 hover:text-white transition-colors ml-auto p-1"
        aria-label="Fermer la notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
