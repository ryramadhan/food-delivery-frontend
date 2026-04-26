import React, { useState, useCallback } from 'react';
import { ShoppingCart, ImageOff, Loader2 } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters.js';
import { Card, CardContent } from '../ui/Card.jsx';

export const MenuItem = ({ item, onAdd }) => {
  const [isLoading, setIsLoading] = useState(false);
  const stock = Number.isFinite(item.stock) ? item.stock : item.available ? 1 : 0;
  const isAvailable = typeof item.isAvailable === 'boolean' ? item.isAvailable : !!item.available;
  const isOutOfStock = stock <= 0 || !isAvailable;

  const handleAdd = useCallback(async () => {
    if (isLoading || isOutOfStock) return;
    setIsLoading(true);
    try {
      await onAdd(item);
    } finally {
      setIsLoading(false);
    }
  }, [item, onAdd, isLoading, isOutOfStock]);

  return (
    <Card className={`group flex h-full flex-col overflow-hidden border-[#2a2a2a] bg-[#1a1a1a] shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 ease-out ${isOutOfStock ? 'opacity-75' : ''}`}>
      {/* Food Photo - 4:3 Aspect Ratio */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#252525]">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent z-10" />
        <img
          src={item.photo || '/images/placeholder.svg'}
          alt={item.name}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/images/placeholder.svg';
          }}
        />
        {/* Availability Badge */}
        {isOutOfStock && (
          <>
            <div className="absolute inset-0 bg-black/60 z-20" />
            <div className="absolute left-3 top-3 z-30 inline-flex items-center rounded-full bg-[#1a1a1a]/90 backdrop-blur-sm px-3 py-1.5 text-xs font-bold text-[#888888] border border-[#333333]">
              HABIS
            </div>
          </>
        )}
      </div>
      <CardContent className="flex flex-1 flex-col justify-between p-4 gap-3">
        <div className="space-y-1.5">
          <h4 className={`line-clamp-2 text-[15px] font-semibold leading-snug ${isOutOfStock ? 'text-[#666666]' : 'text-white'}`}>
            {item.name}
          </h4>
          {item.description && (
            <p className="line-clamp-2 text-xs text-[#888888] leading-relaxed">{item.description}</p>
          )}
        </div>
        <div className="pt-1 space-y-3">
          <span className={`block text-base font-semibold ${isOutOfStock ? 'text-[#666666]' : 'text-white'}`}>
            {formatCurrency(item.price)}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            disabled={isOutOfStock || isLoading}
            className={[
              'w-full h-11 inline-flex items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all duration-200',
              isOutOfStock
                ? 'cursor-not-allowed bg-[#252525] text-[#666666]'
                : isLoading
                  ? 'cursor-wait bg-white text-[#0a0a0a]'
                  : 'bg-[#2a2a2a] text-white hover:bg-[#3a3a3a] active:bg-[#444444] focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1a1a]'
            ].join(' ')}
          >
            {isOutOfStock ? (
              <span>Stok Habis</span>
            ) : isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Menambahkan...</span>
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                <span>Tambah</span>
              </>
            )}
          </button>
        </div>
      </CardContent>
    </Card>
  );
};
