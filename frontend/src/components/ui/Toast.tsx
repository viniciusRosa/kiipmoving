'use client';

import { FiThumbsUp } from "react-icons/fi";
import { FiThumbsDown } from "react-icons/fi";

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose: () => void;
}

export function Toast({ message, type = 'info', onClose }: ToastProps) {
  const bgColor = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  }[type];

  return (
    <div className={`${bgColor} text-white px-4 py-3 rounded-lg shadow-lg flex items-center justify-between min-w-[300px] pointer-events-auto animate-in slide-in-from-right-5 fade-in duration-300`}>
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined">
          {type === 'error' ? <FiThumbsDown />
         : type === 'success' ? <FiThumbsUp />
         : <FiThumbsUp />}
        </span>
        <span className="text-sm font-medium">{message}</span>
      </div>
      <button onClick={onClose} className="hover:bg-white/20 p-1 rounded transition-colors">
        <span className="material-symbols-outlined text-sm">close</span>
      </button>
    </div>
  );
}
