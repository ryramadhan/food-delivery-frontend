import React from 'react';
import { Receipt } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters.js';
import { Card, CardContent } from '../ui/Card.jsx';

export const CartSummary = ({ total, itemCount = 0 }) => (
  <Card className="border border-[#2a2a2a] bg-[#111111] shadow-sm">
    <CardContent className="p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-white">
          <Receipt className="h-5 w-5 text-[#6b6b6b]" />
          <h3 className="font-semibold">Ringkasan</h3>
        </div>
        <span className="rounded-full bg-[#1a1a1a] px-2.5 py-1 text-xs font-semibold text-[#a1a1a1] border border-[#2a2a2a]">
          {itemCount} item
        </span>
      </div>

      <div className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between text-[#a1a1a1]">
          <span>Subtotal</span>
          <span className="tabular-nums font-medium text-white">{formatCurrency(total)}</span>
        </div>
        <div className="flex justify-between text-[#a1a1a1]">
          <span>Ongkir</span>
          <span className="font-semibold text-[#e5e5e5]">Gratis</span>
        </div>
        <div className="border-t border-[#2a2a2a] pt-3">
          <div className="flex items-baseline justify-between gap-2 text-base font-bold text-white">
            <span>Total</span>
            <span className="text-white tabular-nums">{formatCurrency(total)}</span>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);
