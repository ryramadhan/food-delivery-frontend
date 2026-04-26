import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Package } from 'lucide-react';
import { orderAPI } from '../../api/order.api.js';
import { useOrderStore } from '../../store/orderStore.js';
import { OrderCard } from '../../components/order/OrderCard.jsx';
import { Container, Section } from '../../components/ui/Container.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { Button } from '../../components/ui/Button.jsx';

export default function OrderHistory() {
  const [searchParams, setSearchParams] = useSearchParams();
  const checkoutSuccess = searchParams.get('checkout') === 'success';
  
  const { orders, setOrders, isFresh } = useOrderStore();
  // Loading hanya jika data kosong, tidak saat data sudah ada (cache hit)
  const [loading, setLoading] = useState(orders.length === 0);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      // Cache hit: data ada dan masih fresh (kurang dari 5 menit)
      if (orders.length > 0 && isFresh()) {
        setLoading(false);
        return;
      }
      
      // Cache miss: data kosong atau expired
      try {
        setLoading(true);
        const response = await orderAPI.getMyOrders(1);
        setOrders(response?.data || []);
        setError(null);
      } catch (err) {
        setError(err.message || 'Gagal memuat pesanan');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Fetch sekali saat mount

  const hasOrders = orders.length > 0;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#0a0a0a]">
      <Section>
        <Container>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1a1a1a] shadow-sm ring-1 ring-white/5">
                <Package className="h-5 w-5 text-[#a1a1a1]" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-white">Riwayat Pesanan</h1>
                <p className="mt-0.5 text-sm text-[#a1a1a1]">
                  {hasOrders ? `${orders.length} pesanan ditemukan` : 'Pantau status dan lihat detail pesanan.'}
                </p>
              </div>
            </div>
          </div>

          {checkoutSuccess ? (
            <div className="mb-4 rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] px-4 py-3 text-sm text-[#a1a1a1]">
              Pesanan berhasil dibuat.
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="ml-2 h-8 px-1 font-semibold underline"
                onClick={() => setSearchParams({})}
              >
                Tutup
              </Button>
            </div>
          ) : null}

          {error ? (
            <div className="mb-4 rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] px-4 py-3 text-sm text-[#a1a1a1]">
              {error}
            </div>
          ) : null}

          {loading ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#2a2a2a] border-t-white" />
              <p className="mt-4 text-sm text-[#6b6b6b]">Memuat pesanan...</p>
            </div>
          ) : !hasOrders ? (
            <EmptyState
              title="Belum ada pesanan"
              description="Pesanan kamu akan muncul di sini setelah checkout."
              actionLabel="Pesan Sekarang"
              actionTo="/search"
              secondaryLabel="Kembali ke Home"
              secondaryTo="/"
            />
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </Container>
      </Section>
    </div>
  );
}
