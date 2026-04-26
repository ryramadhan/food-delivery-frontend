import React, { useEffect } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const isSuccess = type === 'success';

  return (
    <div
      className="w-[calc(100vw-2.5rem)] sm:w-80 flex items-center gap-3 rounded-xl px-4 py-3 shadow-xl border animate-slide-in"
      style={{
        backgroundColor: '#111111',
        borderColor: '#2a2a2a',
      }}
    >
      {isSuccess ? (
        <CheckCircle className="h-5 w-5 shrink-0" style={{ color: '#22c55e' }} />
      ) : (
        <XCircle className="h-5 w-5 shrink-0" style={{ color: '#ef4444' }} />
      )}
      <span className="text-sm font-semibold flex-1" style={{ color: '#ffffff' }}>
        {message}
      </span>
      <button
        onClick={onClose}
        className="rounded-full p-1 transition-colors shrink-0"
        style={{ backgroundColor: 'transparent' }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
      >
        <X className="h-4 w-4" style={{ color: '#9ca3af' }} />
      </button>
      <style>{`
        .animate-slide-in {
          animation: slideUp 200ms ease-out;
        }
        @keyframes slideUp {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Toast;
