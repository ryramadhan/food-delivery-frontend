import React from 'react';
import { ShoppingCart } from 'lucide-react';

export const SwitchRestaurantModal = ({ isOpen, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70">
      <div className="w-full max-w-sm rounded-2xl border border-[#2a2a2a] bg-[#111111] p-6 shadow-2xl">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#1a1a1a]">
          <ShoppingCart className="h-6 w-6 text-[#a1a1a1]" />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-white">Ganti Restoran?</h3>
        <p className="mb-6 text-sm text-[#a1a1a1] leading-relaxed">
          Keranjang berisi menu dari restoran lain. Item akan diganti dengan menu baru.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 h-11 rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] px-4 text-sm font-medium text-white hover:bg-[#222222] transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 h-11 rounded-xl bg-[#2a2a2a] px-4 text-sm font-semibold text-white hover:bg-[#3a3a3a] transition-colors"
          >
            Ganti Restoran
          </button>
        </div>
      </div>
    </div>
  );
};
