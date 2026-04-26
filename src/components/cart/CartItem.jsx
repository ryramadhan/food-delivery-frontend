import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters.js';

export const CartItem = ({ item, onRemove, onUpdateQuantity }) => (
  <div className="flex flex-col gap-4 p-3 sm:flex-row sm:items-center sm:gap-5">
    {/* Item Image */}
    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#1a1a1a] ring-1 ring-white/5 sm:h-20 sm:w-20">
      <img
        src={item.photo || '/images/restaurants/pizza.jpg'}
        alt={item.name}
        className="h-full w-full object-cover"
      />
    </div>

    {/* Item Details */}
    <div className="min-w-0 flex-1">
      <h4 className="truncate text-sm font-semibold text-white sm:text-base">{item.name}</h4>
      <p className="mt-0.5 text-xs text-[#6b6b6b]">
        {formatCurrency(item.price)} / item
      </p>
    </div>

    {/* Price & Remove */}
    <div className="flex flex-wrap items-center justify-between gap-3 sm:ml-auto sm:flex-nowrap sm:justify-end">
      {/* Quantity Controls */}
      <div className="inline-flex items-center rounded-lg bg-[#111111] shadow-sm ring-1 ring-[#2a2a2a]">
        <button
          type="button"
          onClick={() => onUpdateQuantity(item.cartItemId, Math.max(1, item.quantity - 1))}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] text-[#a1a1a1] transition-all duration-150 hover:bg-[#222222]"
          aria-label={`Kurangi jumlah ${item.name}`}
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="inline-flex h-8 min-w-[44px] items-center justify-center px-2 text-sm font-semibold text-white">
          {item.quantity}
        </span>
        <button
          type="button"
          onClick={() => onUpdateQuantity(item.cartItemId, item.quantity + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] text-[#a1a1a1] transition-all duration-150 hover:bg-[#222222]"
          aria-label={`Tambah jumlah ${item.name}`}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {/* Subtotal */}
      <div className="flex min-w-[120px] items-center justify-between gap-2 sm:min-w-[140px]">
        <span className="text-sm font-bold tabular-nums text-white">
          {formatCurrency(item.price * item.quantity)}
        </span>

        {/* Delete Button */}
        <button
          type="button"
          onClick={() => onRemove(item.cartItemId)}
          className="rounded-lg p-1.5 text-[#6b6b6b] transition-all duration-150 hover:bg-[#1a1a1a] hover:text-[#a1a1a1]"
          aria-label={`Hapus ${item.name} dari keranjang`}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  </div>
);
