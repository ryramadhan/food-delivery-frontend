import React, { useEffect } from 'react';
import { LogOut } from 'lucide-react';

export const ConfirmLogoutModal = ({ isOpen, onConfirm, onCancel }) => {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onCancel();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center"
      onClick={onCancel}
    >
      <div
        className="bg-[#111111] border border-[#2a2a2a] rounded-2xl p-6 w-full max-w-sm mx-4 shadow-xl transition-all duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center">
          <div className="mb-4">
            <LogOut className="w-10 h-10 text-[#a1a1a1]" />
          </div>
          <h2 className="font-bold text-lg text-white text-center">
            Keluar dari akun?
          </h2>
          <p className="text-sm text-[#6b6b6b] text-center mt-1">
            Kamu harus login kembali untuk memesan.
          </p>
        </div>
        <div className="mt-6 grid gap-3">
          <button
            onClick={onCancel}
            className="w-full min-h-[44px] rounded-xl bg-[#1a1a1a] text-[#a1a1a1] font-medium hover:bg-[#222222] hover:text-white transition-all duration-150 border border-[#2a2a2a]"
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            className="w-full min-h-[44px] rounded-xl bg-white text-[#0a0a0a] font-semibold hover:bg-[#e5e5e5] transition-all duration-150"
          >
            Keluar
          </button>
        </div>
      </div>
    </div>
  );
};
