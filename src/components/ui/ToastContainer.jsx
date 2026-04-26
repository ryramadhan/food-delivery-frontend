import React, { useState, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Toast from './Toast.jsx';

let toastId = 0;
let addToastCallback = null;

export const showToast = (message, type = 'success') => {
  if (addToastCallback) {
    addToastCallback({ message, type, id: ++toastId });
  }
};

export const ToastContainer = () => {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    addToastCallback = ({ message, type, id }) => {
      setToasts((prev) => [...prev, { message, type, id }]);
    };
    return () => {
      addToastCallback = null;
    };
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return createPortal(
    <div
      className="fixed z-[9999] flex flex-col gap-2 pointer-events-none items-end"
      style={{
        bottom: '20px',
        right: '20px',
        left: 'auto',
      }}
    >
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        </div>
      ))}
      <style>{`
        .pointer-events-auto {
          pointer-events: auto;
        }
      `}</style>
    </div>,
    document.body
  );
};

export default ToastContainer;
