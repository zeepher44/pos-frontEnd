// src/components/ConfirmDialog.tsx
import React from 'react';

interface Props {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmDialog: React.FC<Props> = ({ isOpen, title, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm transition-opacity" 
        onClick={onCancel} 
      />

      {/* Modal Content */}
      <div className="relative bg-white rounded-xl p-8 w-full max-w-sm shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 animate-in fade-in zoom-in duration-200">
        <div className="text-center">
          <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </div>
          
          <h3 className="text-2xl font-extrabold text-gray-800 tracking-tight">{title}</h3>
          <p className="text-gray-500 mt-3 leading-relaxed">{message}</p>
        </div>

        <div className="flex flex-col gap-3 mt-8">
          <button 
            onClick={onConfirm}
            className="w-full py-4 bg-red-500 text-white rounded-2xl font-bold hover:bg-red-600 shadow-lg shadow-red-200 transition-all active:scale-95"
          >
            ဟုတ်ကဲ့၊ သေချာပါသည်
          </button>
          <button 
            onClick={onCancel}
            className="w-full py-4 bg-gray-50 text-gray-500 rounded-2xl font-bold hover:bg-gray-100 transition-all"
          >
            မလုပ်တော့ပါ
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;