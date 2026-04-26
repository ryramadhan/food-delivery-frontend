import React from 'react';
import { MapPin, CreditCard, Truck, Lock } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../ui/Card.jsx';
import { Button } from '../ui/Button.jsx';

export const CheckoutForm = ({ onSubmit, loading = false, canSubmit = true }) => {
  return (
    <Card>
      <CardHeader className="border-b border-[#2a2a2a] p-4">
        <h2 className="font-medium text-white">Detail Pengiriman</h2>
      </CardHeader>
      <CardContent className="p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
          className="space-y-4"
        >
          {/* Address */}
          <div className="flex items-start gap-3 rounded-xl border border-[#2a2a2a] bg-[#0f0f0f]/80 p-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1a1a1a]">
              <MapPin className="h-4 w-4 text-[#a1a1a1]" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">Alamat Pengiriman</p>
              <p className="text-xs text-[#6b6b6b]">Alamat akan diambil dari profil Anda</p>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <p className="mb-2 text-sm font-semibold text-white">Metode Pembayaran</p>
            <div className="flex items-center gap-3 rounded-xl border-2 border-[#3a3a3a] bg-[#0f0f0f]/80 p-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1a1a1a]">
                <CreditCard className="h-4 w-4 text-[#a1a1a1]" />
              </div>
              <div className="flex-1">
                <span className="text-sm font-semibold text-white">Cash on Delivery (COD)</span>
                <p className="text-xs text-[#a1a1a1]">Bayar di tempat saat pesanan sampai</p>
              </div>
            </div>
          </div>

          {/* Delivery Note */}
          <div className="flex items-start gap-2 rounded-lg bg-[#1a1a1a] p-3 text-xs text-[#6b6b6b]">
            <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#6b6b6b]" />
            <span>Pesanan akan diproses setelah konfirmasi dari restoran</span>
          </div>

          {/* Submit Button */}
          <Button type="submit" variant="primary" size="lg" fullWidth className="gap-2" disabled={loading || !canSubmit}>
            <Lock className="h-4 w-4" />
            {loading ? 'Memproses...' : 'Konfirmasi Pesanan'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
